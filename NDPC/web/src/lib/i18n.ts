import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
        'nav.dashboard': 'Dashboard',
        'nav.analytics': 'Analytics',
      'nav.ropa': 'ROPA',
      'nav.breaches': 'Breaches',
      'nav.compliance': 'Compliance',
      'nav.reports': 'Reports',
      'nav.analytics': 'Analytics',
      'nav.settings': 'Settings',
      'nav.chat': 'Chat',
      'nav.logout': 'Logout',
      
      // Common
      'common.loading': 'Loading...',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.view': 'View',
      'common.upload': 'Upload',
      'common.download': 'Download',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.export': 'Export',
      'common.import': 'Import',
      
      // Authentication
      'auth.login': 'Login',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.forgotPassword': 'Forgot Password?',
      'auth.loginButton': 'Sign In',
      'auth.loginSuccess': 'Login successful!',
      'auth.loginError': 'Invalid credentials',
      'auth.logoutSuccess': 'Logged out successfully',
      
      // Dashboard
      'dashboard.welcome': 'Welcome back',
      'dashboard.overview': 'Overview',
      'dashboard.recentActivity': 'Recent Activity',
      'dashboard.quickActions': 'Quick Actions',
      
      // ROPA
      'ropa.title': 'Record of Processing Activities',
      'ropa.addNew': 'Add New ROPA',
      'ropa.dataController': 'Data Controller',
      'ropa.processingPurpose': 'Processing Purpose',
      'ropa.dataCategories': 'Data Categories',
      'ropa.recipients': 'Recipients',
      'ropa.retentionPeriod': 'Retention Period',
      'ropa.securityMeasures': 'Security Measures',
      
      // Breaches
      'breach.title': 'Data Breaches',
      'breach.reportNew': 'Report New Breach',
      'breach.severity': 'Severity',
      'breach.status': 'Status',
      'breach.dateReported': 'Date Reported',
      'breach.affectedRecords': 'Affected Records',
      'breach.description': 'Description',
      
      // AI Assistant
      'ai.scanning': 'AI is scanning your document...',
      'ai.vulnerabilities': 'Vulnerabilities Detected',
      'ai.riskScore': 'Risk Score',
      'ai.recommendations': 'Recommendations',
      'ai.chatPlaceholder': 'Ask me about compliance...',
      
      // Analytics
      'analytics.title': 'Analytics Dashboard',
      'analytics.subtitle': 'Comprehensive data protection and compliance analytics',
      'analytics.timeRange.1month': 'Last Month',
      'analytics.timeRange.3months': 'Last 3 Months',
      'analytics.timeRange.6months': 'Last 6 Months',
      'analytics.timeRange.1year': 'Last Year',
      'analytics.stats.totalROPA': 'Total ROPA Records',
      'analytics.stats.activeBreaches': 'Active Breaches',
      'analytics.stats.complianceScore': 'Compliance Score',
      'analytics.stats.riskReduction': 'Risk Reduction',
      'analytics.charts.ropaSubmissions': 'ROPA Submission Trends',
      'analytics.charts.complianceStatus': 'Compliance Status Distribution',
      'analytics.charts.breachAnalysis': 'Breach Analysis by Type',
      'analytics.charts.riskDistribution': 'Risk Distribution by Department',
      'analytics.charts.monthlyTrends': 'Monthly Incident Trends',
      'analytics.export.title': 'Export Reports',
      'analytics.export.pdf': 'Export PDF',
      'analytics.export.excel': 'Export Excel',
      'analytics.export.schedule': 'Schedule Report',
      
      // Settings
      'settings.title': 'Settings',
      'settings.subtitle': 'Manage your account preferences and security settings',
      'settings.tabs.profile': 'Profile',
      'settings.tabs.security': 'Security',
      'settings.tabs.notifications': 'Notifications',
      'settings.tabs.language': 'Language & Region',
      'settings.profile.title': 'Profile Information',
      'settings.profile.firstName': 'First Name',
      'settings.profile.lastName': 'Last Name',
      'settings.profile.email': 'Email Address',
      'settings.profile.department': 'Department',
      'settings.profile.save': 'Save Changes',
      'settings.security.changePassword': 'Change Password',
      'settings.security.currentPassword': 'Current Password',
      'settings.security.newPassword': 'New Password',
      'settings.security.confirmPassword': 'Confirm Password',
      'settings.security.updatePassword': 'Update Password',
      'settings.security.twoFactor': 'Two-Factor Authentication',
      'settings.security.twoFactorDesc': 'Add an extra layer of security to your account',
      'settings.security.authenticatorApp': 'Authenticator App',
      'settings.security.enable': 'Enable',
      'settings.notifications.title': 'Notification Preferences',
      'settings.notifications.methods': 'Notification Methods',
      'settings.notifications.types': 'Notification Types',
      'settings.notifications.email': 'Email Notifications',
      'settings.notifications.push': 'Push Notifications',
      'settings.notifications.sms': 'SMS Notifications',
      'settings.notifications.breaches': 'Data Breach Alerts',
      'settings.notifications.ropaUpdates': 'ROPA Updates',
      'settings.notifications.systemAlerts': 'System Alerts',
      'settings.notifications.save': 'Save Preferences',
      'settings.language.title': 'Language & Region',
      'settings.language.subtitle': 'Choose your preferred language for the interface',
      
      // Roles
      'role.dpo': 'Data Protection Officer',
      'role.department': 'Department',
      'role.user': 'User',
    }
  },
  fr: {
    translation: {
      // Navigation
      'nav.dashboard': 'Tableau de bord',
      'nav.ropa': 'ROPA',
      'nav.breaches': 'Violations',
      'nav.compliance': 'Conformité',
      'nav.reports': 'Rapports',
      'nav.analytics': 'Analyses',
      'nav.settings': 'Paramètres',
      'nav.chat': 'Chat',
      'nav.logout': 'Déconnexion',
      
      // Common
      'common.loading': 'Chargement...',
      'common.save': 'Enregistrer',
      'common.cancel': 'Annuler',
      'common.delete': 'Supprimer',
      'common.edit': 'Modifier',
      'common.view': 'Voir',
      'common.upload': 'Télécharger',
      'common.download': 'Télécharger',
      'common.search': 'Rechercher',
      'common.filter': 'Filtrer',
      'common.export': 'Exporter',
      'common.import': 'Importer',
      
      // Authentication
      'auth.login': 'Connexion',
      'auth.email': 'Email',
      'auth.password': 'Mot de passe',
      'auth.forgotPassword': 'Mot de passe oublié?',
      'auth.loginButton': 'Se connecter',
      'auth.loginSuccess': 'Connexion réussie!',
      'auth.loginError': 'Identifiants invalides',
      'auth.logoutSuccess': 'Déconnexion réussie',
      
      // Dashboard
      'dashboard.welcome': 'Bon retour',
      'dashboard.overview': 'Aperçu',
      'dashboard.recentActivity': 'Activité récente',
      'dashboard.quickActions': 'Actions rapides',
      
      // Roles
      'role.dpo': 'Délégué à la Protection des Données',
      'role.department': 'Département',
      'role.user': 'Utilisateur',
    }
  },
  es: {
    translation: {
      // Navigation
      'nav.dashboard': 'Panel de Control',
      'nav.ropa': 'ROPA',
      'nav.breaches': 'Violaciones',
      'nav.compliance': 'Cumplimiento',
      'nav.reports': 'Informes',
      'nav.analytics': 'Análisis',
      'nav.settings': 'Configuración',
      'nav.chat': 'Chat',
      'nav.logout': 'Cerrar Sesión',
      
      // Common
      'common.loading': 'Cargando...',
      'common.save': 'Guardar',
      'common.cancel': 'Cancelar',
      'common.delete': 'Eliminar',
      'common.edit': 'Editar',
      'common.view': 'Ver',
      'common.upload': 'Subir',
      'common.download': 'Descargar',
      'common.search': 'Buscar',
      'common.filter': 'Filtrar',
      'common.export': 'Exportar',
      'common.import': 'Importar',
      
      // Authentication
      'auth.login': 'Iniciar Sesión',
      'auth.email': 'Correo',
      'auth.password': 'Contraseña',
      'auth.forgotPassword': '¿Olvidaste tu contraseña?',
      'auth.loginButton': 'Iniciar Sesión',
      'auth.loginSuccess': '¡Inicio de sesión exitoso!',
      'auth.loginError': 'Credenciales inválidas',
      'auth.logoutSuccess': 'Sesión cerrada exitosamente',
      
      // Roles
      'role.dpo': 'Oficial de Protección de Datos',
      'role.department': 'Departamento',
      'role.user': 'Usuario',
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n