// NDPC Service Worker
const CACHE_NAME = 'ndpc-v1.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/enhanced-dpo-dashboard.html',
  '/analytics-dashboard.html',
  '/real-time-notifications.html',
  '/user-management.html',
  '/breach-reports.html',
  '/login.html',
  '/register.html',
  '/settings.html',
  '/auth.js',
  '/database.js',
  '/notification-system.js',
  '/ai-threat-detector.js',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
];

// Install event - cache resources
self.addEventListener('install', event => {
  console.log('NDPC Service Worker: Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('NDPC Service Worker: Caching app shell');
        return cache.addAll(urlsToCache);
      })
      .catch(error => {
        console.error('NDPC Service Worker: Cache failed:', error);
      })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  console.log('NDPC Service Worker: Activating...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('NDPC Service Worker: Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip chrome-extension and other non-http requests
  if (!event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        if (response) {
          console.log('NDPC Service Worker: Serving from cache:', event.request.url);
          return response;
        }

        console.log('NDPC Service Worker: Fetching from network:', event.request.url);
        return fetch(event.request).then(response => {
          // Don't cache if not a valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
      .catch(error => {
        console.error('NDPC Service Worker: Fetch failed:', error);
        
        // Return offline page for navigation requests
        if (event.request.destination === 'document') {
          return caches.match('/offline.html');
        }
        
        // Return a generic offline response for other requests
        return new Response('Offline - Please check your internet connection', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: new Headers({
            'Content-Type': 'text/plain'
          })
        });
      })
  );
});

// Background sync for offline actions
self.addEventListener('sync', event => {
  console.log('NDPC Service Worker: Background sync triggered:', event.tag);
  
  if (event.tag === 'background-sync-breach-report') {
    event.waitUntil(syncBreachReports());
  }
  
  if (event.tag === 'background-sync-notifications') {
    event.waitUntil(syncNotifications());
  }
});

// Push notifications
self.addEventListener('push', event => {
  console.log('NDPC Service Worker: Push notification received');
  
  const options = {
    body: event.data ? event.data.text() : 'New NDPC notification',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: '1'
    },
    actions: [
      {
        action: 'explore',
        title: 'View Details',
        icon: '/icons/checkmark.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/icons/xmark.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('NDPC Alert', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
  console.log('NDPC Service Worker: Notification clicked');
  
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/real-time-notifications.html')
    );
  } else if (event.action === 'close') {
    // Just close the notification
    return;
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Helper functions for background sync
async function syncBreachReports() {
  try {
    // Get pending breach reports from IndexedDB
    const pendingReports = await getPendingBreachReports();
    
    for (const report of pendingReports) {
      try {
        const response = await fetch('/api/breach-reports', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(report)
        });
        
        if (response.ok) {
          await removePendingBreachReport(report.id);
          console.log('NDPC Service Worker: Synced breach report:', report.id);
        }
      } catch (error) {
        console.error('NDPC Service Worker: Failed to sync breach report:', error);
      }
    }
  } catch (error) {
    console.error('NDPC Service Worker: Background sync failed:', error);
  }
}

async function syncNotifications() {
  try {
    // Sync notification read status and other updates
    const pendingUpdates = await getPendingNotificationUpdates();
    
    for (const update of pendingUpdates) {
      try {
        const response = await fetch(`/api/notifications/${update.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(update.data)
        });
        
        if (response.ok) {
          await removePendingNotificationUpdate(update.id);
          console.log('NDPC Service Worker: Synced notification update:', update.id);
        }
      } catch (error) {
        console.error('NDPC Service Worker: Failed to sync notification:', error);
      }
    }
  } catch (error) {
    console.error('NDPC Service Worker: Notification sync failed:', error);
  }
}

// IndexedDB helper functions (simplified)
async function getPendingBreachReports() {
  // Implementation would use IndexedDB to get pending reports
  return [];
}

async function removePendingBreachReport(id) {
  // Implementation would remove the report from IndexedDB
  console.log('Removing pending breach report:', id);
}

async function getPendingNotificationUpdates() {
  // Implementation would use IndexedDB to get pending updates
  return [];
}

async function removePendingNotificationUpdate(id) {
  // Implementation would remove the update from IndexedDB
  console.log('Removing pending notification update:', id);
}

// Message handling for communication with main thread
self.addEventListener('message', event => {
  console.log('NDPC Service Worker: Message received:', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});