// Real-time Notification System for NDPC Platform
class NotificationSystem {
    constructor(database) {
        this.database = database;
        this.notificationQueue = [];
        this.isInitialized = false;
        this.soundEnabled = true;
        this.visualEnabled = true;
        this.autoRefreshInterval = null;
        
        this.initializeSystem();
    }

    initializeSystem() {
        console.log('Notification System initializing...');
        this.setupEventListeners();
        this.startAutoRefresh();
        this.isInitialized = true;
        console.log('Notification System ready');
    }

    // Create notification for DPO
    createDPONotification(type, title, message, severity = 'medium', metadata = {}) {
        const notification = {
            id: this.generateId(),
            type: type, // 'threat', 'activity', 'system', 'department'
            title: title,
            message: message,
            severity: severity, // 'low', 'medium', 'high', 'critical'
            recipient: 'dpo',
            isRead: false,
            createdAt: new Date().toISOString(),
            metadata: metadata,
            source: metadata.department || 'system'
        };

        // Store in database
        this.database.createNotification(notification);
        
        // Add to queue for immediate display
        this.notificationQueue.push(notification);
        
        // Show notification immediately if on DPO dashboard
        this.showNotification(notification);
        
        // Play sound for critical notifications
        if (severity === 'critical' || severity === 'high') {
            this.playNotificationSound(severity);
        }
        
        console.log(`DPO notification created: ${title}`);
        return notification;
    }

    // Create threat notification
    createThreatNotification(threat) {
        const title = `🚨 ${threat.severity.toUpperCase()} Threat Detected`;
        const message = `${threat.description} in ${threat.departmentName}`;
        
        return this.createDPONotification(
            'threat',
            title,
            message,
            threat.severity,
            {
                threatId: threat.id,
                department: threat.department,
                departmentName: threat.departmentName,
                activityId: threat.activityId,
                aiConfidence: threat.aiConfidence,
                recommendation: threat.recommendation
            }
        );
    }

    // Create activity notification
    createActivityNotification(activity, department) {
        const title = `📋 New Activity: ${activity.title}`;
        const message = `${activity.type} activity submitted by ${department.name}`;
        
        return this.createDPONotification(
            'activity',
            title,
            message,
            'low',
            {
                activityId: activity.id,
                department: activity.department,
                departmentName: department.name,
                activityType: activity.type,
                priority: activity.priority
            }
        );
    }

    // Create system notification
    createSystemNotification(title, message, severity = 'medium') {
        return this.createDPONotification(
            'system',
            title,
            message,
            severity,
            {
                source: 'system',
                timestamp: new Date().toISOString()
            }
        );
    }

    // Legacy method for backward compatibility
    addActivity(activityData) {
        const activity = {
            id: this.generateId(),
            ...activityData,
            timestamp: new Date().toISOString(),
            department: localStorage.getItem('userDepartment') || 'Unknown Department',
            submittedBy: localStorage.getItem('userFullName') || 'Unknown User'
        };

        // Use database if available, otherwise fallback to localStorage
        if (this.database) {
            this.database.createActivity(activity);
            
            // Create notification for DPO
            this.createActivityNotification(activity, { name: activity.department });
        } else {
            // Fallback to localStorage
            const activities = JSON.parse(localStorage.getItem('department_activities') || '[]');
            activities.unshift(activity);
            localStorage.setItem('department_activities', JSON.stringify(activities));
            
            // Create basic notification
            this.createNotification(activity);
        }

        return activity;
    }

    // Legacy notification creation for backward compatibility
    createNotification(activity) {
        const notification = {
            id: this.generateId(),
            type: 'department_activity',
            title: `New ${this.formatActivityType(activity.activityType)} Activity`,
            message: `${activity.department} submitted: ${activity.activityDescription.substring(0, 100)}${activity.activityDescription.length > 100 ? '...' : ''}`,
            activityId: activity.id,
            department: activity.department,
            submittedBy: activity.submittedBy,
            priority: activity.activityPriority,
            timestamp: activity.timestamp,
            read: false
        };

        // Use database if available
        if (this.database) {
            this.database.createNotification(notification);
        } else {
            // Fallback to localStorage
            const notifications = JSON.parse(localStorage.getItem('dpo_notifications') || '[]');
            notifications.unshift(notification);
            localStorage.setItem('dpo_notifications', JSON.stringify(notifications));
        }

        this.updateNotificationCount();
        return notification;
    }

    // Show notification in UI
    showNotification(notification) {
        if (!this.visualEnabled) return;

        // Create notification element
        const notificationEl = this.createNotificationElement(notification);
        
        // Add to notification container
        const container = this.getNotificationContainer();
        container.appendChild(notificationEl);
        
        // Auto-remove after delay (except critical)
        if (notification.severity !== 'critical') {
            setTimeout(() => {
                if (notificationEl.parentNode) {
                    notificationEl.remove();
                }
            }, this.getDisplayDuration(notification.severity));
        }
        
        // Update notification badge
        this.updateNotificationBadge();
    }

    // Create notification HTML element
    createNotificationElement(notification) {
        const div = document.createElement('div');
        div.className = `notification notification-${notification.severity || 'medium'} notification-${notification.type}`;
        div.setAttribute('data-notification-id', notification.id);
        
        const severityIcon = this.getSeverityIcon(notification.severity || 'medium');
        const typeIcon = this.getTypeIcon(notification.type);
        
        div.innerHTML = `
            <div class="notification-header">
                <span class="notification-icons">${severityIcon} ${typeIcon}</span>
                <span class="notification-time">${this.formatTime(notification.createdAt || notification.timestamp)}</span>
                <button class="notification-close" onclick="window.notificationSystem.dismissNotification('${notification.id}')">&times;</button>
            </div>
            <div class="notification-content">
                <h4 class="notification-title">${notification.title}</h4>
                <p class="notification-message">${notification.message}</p>
                ${this.getNotificationActions(notification)}
            </div>
        `;
        
        // Add click handler to mark as read
        div.addEventListener('click', () => {
            this.markAsRead(notification.id);
        });
        
        return div;
    }

    // Get notification container
    getNotificationContainer() {
        let container = document.getElementById('notification-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-container';
            container.className = 'notification-container';
            document.body.appendChild(container);
        }
        return container;
    }

    // Get severity icon
    getSeverityIcon(severity) {
        const icons = {
            low: '🔵',
            medium: '🟡',
            high: '🟠',
            critical: '🔴'
        };
        return icons[severity] || '⚪';
    }

    // Get type icon
    getTypeIcon(type) {
        const icons = {
            threat: '🚨',
            activity: '📋',
            system: '⚙️',
            department: '🏢',
            department_activity: '📋'
        };
        return icons[type] || '📢';
    }

    // Get notification actions based on type
    getNotificationActions(notification) {
        let actions = '';
        
        if (notification.type === 'threat') {
            actions = `
                <div class="notification-actions">
                    <button class="btn-small btn-primary" onclick="window.notificationSystem.viewThreat('${notification.metadata?.threatId}')">
                        View Threat
                    </button>
                    <button class="btn-small btn-secondary" onclick="window.notificationSystem.viewActivity('${notification.metadata?.activityId}')">
                        View Activity
                    </button>
                </div>
            `;
        } else if (notification.type === 'activity' || notification.type === 'department_activity') {
            const activityId = notification.metadata?.activityId || notification.activityId;
            actions = `
                <div class="notification-actions">
                    <button class="btn-small btn-primary" onclick="window.notificationSystem.viewActivity('${activityId}')">
                        View Activity
                    </button>
                </div>
            `;
        }
        
        return actions;
    }

    // Get display duration based on severity
    getDisplayDuration(severity) {
        const durations = {
            low: 5000,      // 5 seconds
            medium: 8000,   // 8 seconds
            high: 12000,    // 12 seconds
            critical: 0     // Never auto-dismiss
        };
        return durations[severity] || 8000;
    }

    // Play notification sound
    playNotificationSound(severity) {
        if (!this.soundEnabled) return;
        
        try {
            // Create audio context for different severity sounds
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Different frequencies for different severities
            const frequencies = {
                low: 440,      // A4
                medium: 523,   // C5
                high: 659,     // E5
                critical: 880  // A5
            };
            
            oscillator.frequency.setValueAtTime(frequencies[severity] || 523, audioContext.currentTime);
            oscillator.type = severity === 'critical' ? 'sawtooth' : 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
            
        } catch (error) {
            console.log('Audio notification not available:', error);
        }
    }

    // Format activity type for display
    formatActivityType(type) {
        return type.split('_').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    // Get all notifications
    getNotifications(userId) {
        if (this.database) {
            return this.database.getNotifications(userId);
        } else {
            // Fallback to localStorage
            const stored = localStorage.getItem('dpo_notifications');
            return stored ? JSON.parse(stored) : [];
        }
    }

    getNotificationsByUser(userId, role) {
        return this.database.getNotificationsByUser(userId, role);
    }

    getNotificationsByRole(role) {
        return this.database.getNotificationsByRole(role);
    }

    getNotificationsByDepartment(department) {
        return this.database.getNotificationsByDepartment(department);
    }

    // Get unread notifications
    getUnreadNotifications() {
        if (this.database) {
            return this.database.getUnreadNotifications();
        } else {
            return this.getNotifications().filter(n => !n.read && !n.isRead);
        }
    }

    // Get unread notifications count
    getUnreadCount() {
        return this.getUnreadNotifications().length;
    }

    // Mark notification as read
    markAsRead(notificationId) {
        if (this.database) {
            this.database.markNotificationAsRead(notificationId);
        } else {
            // Fallback to localStorage
            const notifications = this.getNotifications();
            const notification = notifications.find(n => n.id === notificationId);
            if (notification) {
                notification.read = true;
                notification.isRead = true;
                localStorage.setItem('dpo_notifications', JSON.stringify(notifications));
            }
        }
        
        // Update UI
        const notificationEl = document.querySelector(`[data-notification-id="${notificationId}"]`);
        if (notificationEl) {
            notificationEl.classList.add('notification-read');
        }
        
        this.updateNotificationBadge();
        this.updateNotificationCount();
    }

    // Dismiss notification
    dismissNotification(notificationId) {
        this.markAsRead(notificationId);
        
        const notificationEl = document.querySelector(`[data-notification-id="${notificationId}"]`);
        if (notificationEl) {
            notificationEl.remove();
        }
    }

    // Mark all notifications as read
    markAllAsRead() {
        const notifications = this.getNotifications();
        notifications.forEach(n => {
            if (this.database) {
                this.database.markNotificationAsRead(n.id);
            } else {
                n.read = true;
                n.isRead = true;
            }
        });
        
        if (!this.database) {
            localStorage.setItem('dpo_notifications', JSON.stringify(notifications));
        }
        
        this.updateNotificationBadge();
        this.updateNotificationCount();
    }

    // Update notification badge count
    updateNotificationBadge() {
        const unreadCount = this.getUnreadCount();
        const badges = document.querySelectorAll('.notification-badge');
        
        badges.forEach(badge => {
            if (unreadCount > 0) {
                badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
                badge.style.display = 'inline-block';
            } else {
                badge.style.display = 'none';
            }
        });
    }

    // Start auto-refresh for real-time updates
    startAutoRefresh() {
        if (this.autoRefreshInterval) {
            clearInterval(this.autoRefreshInterval);
        }
        
        this.autoRefreshInterval = setInterval(() => {
            this.checkForNewNotifications();
            this.updateNotificationBadge();
        }, 5000); // Check every 5 seconds
    }

    // Check for new notifications
    checkForNewNotifications() {
        const notifications = this.getNotifications();
        const recentNotifications = notifications.filter(notification => {
            const notificationTime = new Date(notification.createdAt || notification.timestamp);
            const fiveSecondsAgo = new Date(Date.now() - 5000);
            return notificationTime > fiveSecondsAgo && !notification.displayed;
        });
        
        recentNotifications.forEach(notification => {
            this.showNotification(notification);
            // Mark as displayed to avoid showing again
            notification.displayed = true;
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Listen for page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.updateNotificationBadge();
            }
        });
        
        // Listen for window focus
        window.addEventListener('focus', () => {
            this.updateNotificationBadge();
        });
    }

    // Action handlers
    viewThreat(threatId) {
        // Redirect to threat details or open modal
        console.log('Viewing threat:', threatId);
        // Implementation depends on UI structure
        if (typeof showThreatDetails === 'function') {
            showThreatDetails(threatId);
        }
    }

    viewActivity(activityId) {
        // Redirect to activity details or open modal
        console.log('Viewing activity:', activityId);
        // Implementation depends on UI structure
        if (typeof showActivityDetails === 'function') {
            showActivityDetails(activityId);
        }
    }

    // Legacy methods for backward compatibility
    getActivity(activityId) {
        if (this.database) {
            return this.database.getActivity(activityId);
        } else {
            const activities = JSON.parse(localStorage.getItem('department_activities') || '[]');
            return activities.find(a => a.id === activityId);
        }
    }

    getAllActivities() {
        if (this.database) {
            return this.database.getActivities();
        } else {
            return JSON.parse(localStorage.getItem('department_activities') || '[]');
        }
    }

    getActivitiesByDepartment(department) {
        return this.getAllActivities().filter(a => a.department === department);
    }

    getActivitiesByPriority(priority) {
        return this.getAllActivities().filter(a => a.activityPriority === priority || a.priority === priority);
    }

    getActivitiesByType(type) {
        return this.getAllActivities().filter(a => a.activityType === type || a.type === type);
    }

    // Update notification count in UI
    updateNotificationCount() {
        const countElement = document.getElementById('notificationCount');
        const unreadCount = this.getUnreadCount();
        
        if (countElement) {
            if (unreadCount > 0) {
                countElement.textContent = unreadCount > 99 ? '99+' : unreadCount;
                countElement.style.display = 'block';
            } else {
                countElement.style.display = 'none';
            }
        }
    }

    // Utility functions
    generateId() {
        return 'notif_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        
        return date.toLocaleDateString();
    }

    // Settings
    enableSound() {
        this.soundEnabled = true;
    }

    disableSound() {
        this.soundEnabled = false;
    }

    enableVisual() {
        this.visualEnabled = true;
    }

    disableVisual() {
        this.visualEnabled = false;
    }

    // Send activity submission notification
    sendActivitySubmissionNotification(activityData, currentUser) {
        const title = '📋 New Activity Submitted';
        const message = `Activity "${activityData.activityDescription || activityData.description}" has been submitted by ${currentUser.name || currentUser.username} from ${activityData.department}.`;
        
        return this.createActivityNotification({
            ...activityData,
            type: 'activity_submission',
            submittedBy: currentUser.name || currentUser.username,
            submittedAt: new Date().toISOString()
        }, { name: activityData.department });
    }

    // Send activity approval notification
    sendActivityApprovalNotification(activity, approver) {
        const title = '✅ Activity Approved';
        const message = `Your activity "${activity.activityDescription || activity.description}" has been approved by ${approver.name || approver.username}.`;
        
        return this.createDPONotification(
            'activity_approval',
            title,
            message,
            'medium',
            {
                ...activity,
                approvedBy: approver.name || approver.username,
                approvedAt: new Date().toISOString(),
                status: 'approved'
            }
        );
    }

    // Send activity rejection notification
    sendActivityRejectionNotification(activity, rejector, reason) {
        const title = '❌ Activity Rejected';
        const message = `Your activity "${activity.activityDescription || activity.description}" has been rejected by ${rejector.name || rejector.username}. Reason: ${reason}`;
        
        return this.createDPONotification(
            'activity_rejection',
            title,
            message,
            'medium',
            {
                ...activity,
                rejectedBy: rejector.name || rejector.username,
                rejectedAt: new Date().toISOString(),
                rejectionReason: reason,
                status: 'rejected'
            }
        );
    }

    // Test notification
    sendTestNotification() {
        this.createSystemNotification(
            '🧪 Test Notification',
            'This is a test notification to verify the system is working correctly.',
            'medium'
        );
    }

    // Delete notification
    deleteNotification(notificationId) {
        if (this.database) {
            // Database implementation would need a delete method
            console.log('Delete notification from database:', notificationId);
        } else {
            const notifications = this.getNotifications();
            const filtered = notifications.filter(n => n.id !== notificationId);
            localStorage.setItem('dpo_notifications', JSON.stringify(filtered));
        }
        this.updateNotificationCount();
    }

    // Clear old notifications (older than 30 days)
    clearOldNotifications() {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const notifications = this.getNotifications();
        const filtered = notifications.filter(n => 
            new Date(n.timestamp || n.createdAt) > thirtyDaysAgo
        );
        
        if (!this.database) {
            localStorage.setItem('dpo_notifications', JSON.stringify(filtered));
        }
        
        this.updateNotificationCount();
    }

    // Search activities
    searchActivities(query) {
        const lowercaseQuery = query.toLowerCase();
        return this.getAllActivities().filter(activity => 
            (activity.activityDescription || activity.description || '').toLowerCase().includes(lowercaseQuery) ||
            (activity.department || '').toLowerCase().includes(lowercaseQuery) ||
            (activity.submittedBy || activity.createdBy || '').toLowerCase().includes(lowercaseQuery) ||
            (activity.activityType || activity.type || '').toLowerCase().includes(lowercaseQuery)
        );
    }

    // Get recent activities (last 7 days)
    getRecentActivities() {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        return this.getAllActivities().filter(a => 
            new Date(a.timestamp || a.createdAt) > sevenDaysAgo
        );
    }

    // Get activity statistics
    getActivityStats() {
        const activities = this.getAllActivities();
        const stats = {
            total: activities.length,
            byType: {},
            byPriority: {},
            byDepartment: {},
            recent: this.getRecentActivities().length
        };

        activities.forEach(activity => {
            // Count by type
            const type = activity.activityType || activity.type || 'unknown';
            stats.byType[type] = (stats.byType[type] || 0) + 1;
            
            // Count by priority
            const priority = activity.priority || 'medium';
            stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;
            
            // Count by department
            const department = activity.department || 'unknown';
            stats.byDepartment[department] = (stats.byDepartment[department] || 0) + 1;
        });

        return stats;
    }
}

// Initialize global notification system
window.notificationSystem = new NotificationSystem(window.ndpcDatabase);