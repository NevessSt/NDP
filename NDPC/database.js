// Enhanced Local Database System for NDPC Platform with AI Threat Detection
class LocalDatabase {
    constructor() {
        this.initializeDatabase();
    }

    initializeDatabase() {
        // Initialize default data structure if not exists
        if (!localStorage.getItem('ndpc_users')) {
            localStorage.setItem('ndpc_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('ndpc_departments')) {
            localStorage.setItem('ndpc_departments', JSON.stringify([
                { id: 'it', name: 'Information Technology', hasHead: false, logo: '💻', threatLevel: 'low', lastActivity: null },
                { id: 'hr', name: 'Human Resources', hasHead: false, logo: '👥', threatLevel: 'low', lastActivity: null },
                { id: 'legal', name: 'Legal Department', hasHead: false, logo: '⚖️', threatLevel: 'low', lastActivity: null },
                { id: 'finance', name: 'Finance Department', hasHead: false, logo: '💰', threatLevel: 'low', lastActivity: null },
                { id: 'operations', name: 'Operations', hasHead: false, logo: '🔧', threatLevel: 'low', lastActivity: null }
            ]));
        }
        if (!localStorage.getItem('ndpc_activities')) {
            localStorage.setItem('ndpc_activities', JSON.stringify([]));
        }
        if (!localStorage.getItem('ndpc_approvals')) {
            localStorage.setItem('ndpc_approvals', JSON.stringify([]));
        }
        if (!localStorage.getItem('ndpc_threats')) {
            localStorage.setItem('ndpc_threats', JSON.stringify([]));
        }
        if (!localStorage.getItem('ndpc_notifications')) {
            localStorage.setItem('ndpc_notifications', JSON.stringify([]));
        }
        if (!localStorage.getItem('ndpc_department_folders')) {
            localStorage.setItem('ndpc_department_folders', JSON.stringify({
                it: { activities: [], threats: [], reports: [] },
                hr: { activities: [], threats: [], reports: [] },
                legal: { activities: [], threats: [], reports: [] },
                finance: { activities: [], threats: [], reports: [] },
                operations: { activities: [], threats: [], reports: [] }
            }));
        }
        if (!localStorage.getItem('ndpc_settings')) {
            localStorage.setItem('ndpc_settings', JSON.stringify({
                dpoExists: false,
                systemInitialized: false,
                aiEnabled: true,
                threatDetectionLevel: 'medium'
            }));
        }
    }

    // Enhanced User Management
    createUser(userData) {
        const users = this.getUsers();
        const settings = this.getSettings();
        
        // Validate user creation rules
        if (userData.role === 'dpo' && settings.dpoExists) {
            throw new Error('DPO account already exists. Only one DPO account is allowed.');
        }
        
        if (userData.role === 'department_head') {
            const departments = this.getDepartments();
            const department = departments.find(d => d.id === userData.department);
            if (department && department.hasHead) {
                throw new Error(`Department ${department.name} already has a head. Only one head per department is allowed.`);
            }
        }
        
        // Generate unique ID
        userData.id = this.generateId();
        userData.createdAt = new Date().toISOString();
        userData.isActive = true;
        
        // Add user
        users.push(userData);
        localStorage.setItem('ndpc_users', JSON.stringify(users));
        
        // Update settings and department info
        if (userData.role === 'dpo') {
            settings.dpoExists = true;
            settings.systemInitialized = true;
            localStorage.setItem('ndpc_settings', JSON.stringify(settings));
        }
        
        if (userData.role === 'department_head') {
            this.updateDepartmentHead(userData.department, true);
        }
        
        return userData;
    }

    getUsers() {
        return JSON.parse(localStorage.getItem('ndpc_users') || '[]');
    }

    getUserById(id) {
        const users = this.getUsers();
        return users.find(user => user.id === id);
    }

    getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(user => user.email === email);
    }

    updateUser(id, updates) {
        const users = this.getUsers();
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            localStorage.setItem('ndpc_users', JSON.stringify(users));
            return users[userIndex];
        }
        return null;
    }

    // Department Management
    getDepartments() {
        return JSON.parse(localStorage.getItem('ndpc_departments') || '[]');
    }

    getDepartmentById(id) {
        const departments = this.getDepartments();
        return departments.find(dept => dept.id === id);
    }

    updateDepartmentHead(departmentId, hasHead) {
        const departments = this.getDepartments();
        const deptIndex = departments.findIndex(dept => dept.id === departmentId);
        if (deptIndex !== -1) {
            departments[deptIndex].hasHead = hasHead;
            localStorage.setItem('ndpc_departments', JSON.stringify(departments));
        }
    }

    getDepartmentUsers(departmentId) {
        const users = this.getUsers();
        return users.filter(user => user.department === departmentId);
    }

    getDepartmentHead(departmentId) {
        const users = this.getUsers();
        return users.find(user => user.department === departmentId && user.role === 'department_head');
    }

    // Activity Management
    createActivity(activityData) {
        const activities = this.getActivities();
        activityData.id = this.generateId();
        activityData.createdAt = new Date().toISOString();
        activityData.status = 'pending_head_approval'; // Initial status
        
        activities.push(activityData);
        localStorage.setItem('ndpc_activities', JSON.stringify(activities));
        return activityData;
    }

    getActivities() {
        return JSON.parse(localStorage.getItem('ndpc_activities') || '[]');
    }

    getActivitiesByDepartment(departmentId) {
        const activities = this.getActivities();
        return activities.filter(activity => activity.department === departmentId);
    }

    getActivitiesByUser(userId) {
        const activities = this.getActivities();
        return activities.filter(activity => activity.submittedBy === userId);
    }

    getActivitiesForDPO() {
        const activities = this.getActivities();
        // DPO only sees activities approved by department heads
        return activities.filter(activity => activity.status === 'approved_by_head' || activity.status === 'approved_by_dpo');
    }

    getActivitiesForHead(departmentId) {
        const activities = this.getActivities();
        // Department head sees all activities from their department
        return activities.filter(activity => activity.department === departmentId);
    }

    updateActivityStatus(activityId, newStatus, approvedBy = null) {
        const activities = this.getActivities();
        const activityIndex = activities.findIndex(activity => activity.id === activityId);
        
        if (activityIndex !== -1) {
            activities[activityIndex].status = newStatus;
            activities[activityIndex].lastUpdated = new Date().toISOString();
            
            if (approvedBy) {
                activities[activityIndex].approvedBy = approvedBy;
                activities[activityIndex].approvedAt = new Date().toISOString();
            }
            
            localStorage.setItem('ndpc_activities', JSON.stringify(activities));
            
            // Create notifications for workflow
            const activity = activities[activityIndex];
            this.createWorkflowNotifications(activity, newStatus, approvedBy);
            
            // Create approval record
            this.createApprovalRecord(activityId, newStatus, approvedBy);
            
            return activities[activityIndex];
        }
        return null;
    }

    // Approval Workflow Management
    createApprovalRecord(activityId, action, approvedBy) {
        const approvals = this.getApprovals();
        const approval = {
            id: this.generateId(),
            activityId: activityId,
            action: action,
            approvedBy: approvedBy,
            timestamp: new Date().toISOString()
        };
        
        approvals.push(approval);
        localStorage.setItem('ndpc_approvals', JSON.stringify(approvals));
        return approval;
    }

    getApprovals() {
        return JSON.parse(localStorage.getItem('ndpc_approvals') || '[]');
    }

    getApprovalHistory(activityId) {
        const approvals = this.getApprovals();
        return approvals.filter(approval => approval.activityId === activityId);
    }

    // Settings Management
    getSettings() {
        return JSON.parse(localStorage.getItem('ndpc_settings') || '{}');
    }

    updateSettings(updates) {
        const settings = this.getSettings();
        const newSettings = { ...settings, ...updates };
        localStorage.setItem('ndpc_settings', JSON.stringify(newSettings));
        return newSettings;
    }

    // Utility Methods
    generateId() {
        return 'ndpc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Authentication Helper
    authenticateUser(email, password) {
        const user = this.getUserByEmail(email);
        if (user && user.password === password && user.isActive) {
            return {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                department: user.department,
                departmentName: user.departmentName
            };
        }
        return null;
    }

    // System Status
    isSystemInitialized() {
        const settings = this.getSettings();
        return settings.systemInitialized || false;
    }

    isDPOExists() {
        const settings = this.getSettings();
        return settings.dpoExists || false;
    }

    // Threat Management
    createThreat(threatData) {
        const threats = this.getThreats();
        threatData.id = this.generateId();
        threatData.createdAt = new Date().toISOString();
        threatData.status = threatData.status || 'active';
        threatData.severity = threatData.severity || 'medium';
        
        threats.push(threatData);
        localStorage.setItem('ndpc_threats', JSON.stringify(threats));
        
        // Update department threat level
        this.updateDepartmentThreatLevel(threatData.department, threatData.severity);
        
        // Create notification for DPO
        this.createNotification({
            type: 'threat_detected',
            title: `${threatData.severity.toUpperCase()} Threat Detected`,
            message: `AI detected a ${threatData.severity} threat in ${threatData.departmentName}: ${threatData.description}`,
            department: threatData.department,
            threatId: threatData.id,
            priority: threatData.severity === 'critical' ? 'high' : threatData.severity === 'high' ? 'medium' : 'low'
        });
        
        return threatData;
    }

    getThreats() {
        return JSON.parse(localStorage.getItem('ndpc_threats') || '[]');
    }

    getThreatsByDepartment(department) {
        const threats = this.getThreats();
        return threats.filter(threat => threat.department === department);
    }

    updateThreatStatus(threatId, status) {
        const threats = this.getThreats();
        const threat = threats.find(t => t.id === threatId);
        if (threat) {
            threat.status = status;
            threat.updatedAt = new Date().toISOString();
            localStorage.setItem('ndpc_threats', JSON.stringify(threats));
        }
        return threat;
    }

    // Notification Management
    createNotification(notificationData) {
        const notifications = this.getNotifications();
        notificationData.id = this.generateId();
        notificationData.createdAt = new Date().toISOString();
        notificationData.read = false;
        
        notifications.push(notificationData);
        localStorage.setItem('ndpc_notifications', JSON.stringify(notifications));
        
        return notificationData;
    }

    getNotifications() {
        return JSON.parse(localStorage.getItem('ndpc_notifications') || '[]');
    }

    getNotificationsByUser(userId) {
        const notifications = this.getNotifications();
        return notifications.filter(n => n.recipient === userId);
    }

    getNotificationsByRole(role) {
        const notifications = this.getNotifications();
        return notifications.filter(n => n.recipientRole === role);
    }

    getNotificationsByDepartment(departmentId) {
        const notifications = this.getNotifications();
        return notifications.filter(n => n.department === departmentId);
    }

    getUnreadNotifications(userId = null, role = null) {
        const notifications = this.getNotifications();
        let filtered = notifications.filter(n => !n.read);
        
        if (userId) {
            filtered = filtered.filter(n => n.recipient === userId);
        }
        
        if (role) {
            filtered = filtered.filter(n => n.recipientRole === role);
        }
        
        return filtered;
    }

    markNotificationAsRead(notificationId) {
        const notifications = this.getNotifications();
        const notification = notifications.find(n => n.id === notificationId);
        if (notification) {
            notification.read = true;
            notification.readAt = new Date().toISOString();
            localStorage.setItem('ndpc_notifications', JSON.stringify(notifications));
        }
        return notification;
    }

    // Department Folder Management
    getDepartmentFolders() {
        return JSON.parse(localStorage.getItem('ndpc_department_folders') || '{}');
    }

    addToDepartmentFolder(department, type, data) {
        const folders = this.getDepartmentFolders();
        if (!folders[department]) {
            folders[department] = { activities: [], threats: [], reports: [] };
        }
        
        data.addedAt = new Date().toISOString();
        folders[department][type].push(data);
        localStorage.setItem('ndpc_department_folders', JSON.stringify(folders));
        
        return folders[department];
    }

    getDepartmentFolder(department, type = null) {
        const folders = this.getDepartmentFolders();
        if (!folders[department]) return null;
        
        return type ? folders[department][type] : folders[department];
    }

    updateDepartmentThreatLevel(department, severity) {
        const departments = this.getDepartments();
        const dept = departments.find(d => d.id === department);
        if (dept) {
            // Update threat level based on highest severity
            const currentLevel = dept.threatLevel || 'low';
            const severityLevels = { low: 1, medium: 2, high: 3, critical: 4 };
            
            if (severityLevels[severity] > severityLevels[currentLevel]) {
                dept.threatLevel = severity;
                dept.lastActivity = new Date().toISOString();
                localStorage.setItem('ndpc_departments', JSON.stringify(departments));
            }
        }
    }

    // Data Export/Import for backup
    exportData() {
        return {
            users: this.getUsers(),
            departments: this.getDepartments(),
            activities: this.getActivities(),
            approvals: this.getApprovals(),
            settings: this.getSettings(),
            exportDate: new Date().toISOString()
        };
    }

    importData(data) {
        if (data.users) localStorage.setItem('ndpc_users', JSON.stringify(data.users));
        if (data.departments) localStorage.setItem('ndpc_departments', JSON.stringify(data.departments));
        if (data.activities) localStorage.setItem('ndpc_activities', JSON.stringify(data.activities));
        if (data.approvals) localStorage.setItem('ndpc_approvals', JSON.stringify(data.approvals));
        if (data.settings) localStorage.setItem('ndpc_settings', JSON.stringify(data.settings));
    }

    // Clear all data (for testing/reset)
    clearAllData() {
        localStorage.removeItem('ndpc_users');
        localStorage.removeItem('ndpc_departments');
        localStorage.removeItem('ndpc_activities');
        localStorage.removeItem('ndpc_approvals');
        localStorage.removeItem('ndpc_settings');
        this.initializeDatabase();
    }

    // Create workflow notifications based on activity status changes
    createWorkflowNotifications(activity, newStatus, approvedBy) {
        const users = this.getUsers();
        
        switch (newStatus) {
            case 'pending_head_approval':
                // Notify department head when staff submits activity
                const departmentHead = users.find(u => 
                    u.department === activity.department && u.role === 'department_head'
                );
                if (departmentHead) {
                    this.createNotification({
                        title: 'New Activity Submission',
                        message: `${activity.title} requires your approval`,
                        type: 'activity_submission',
                        priority: activity.priority || 'medium',
                        recipient: departmentHead.id,
                        recipientRole: 'department_head',
                        department: activity.department,
                        activityId: activity.id,
                        submittedBy: activity.submittedBy
                    });
                }
                break;
                
            case 'approved_by_head':
                // Notify DPO when department head approves
                const dpo = users.find(u => u.role === 'dpo');
                if (dpo) {
                    this.createNotification({
                        title: 'Activity Approved by Department Head',
                        message: `${activity.title} from ${activity.department} department awaits final approval`,
                        type: 'head_approval',
                        priority: activity.priority || 'medium',
                        recipient: dpo.id,
                        recipientRole: 'dpo',
                        department: activity.department,
                        activityId: activity.id,
                        approvedBy: approvedBy
                    });
                }
                
                // Notify staff member about head approval
                const staffMember = users.find(u => u.id === activity.submittedBy);
                if (staffMember) {
                    this.createNotification({
                        title: 'Activity Approved by Department Head',
                        message: `Your submission "${activity.title}" has been approved by the department head and sent to DPO for final approval`,
                        type: 'approval_update',
                        priority: 'low',
                        recipient: staffMember.id,
                        recipientRole: staffMember.role,
                        department: activity.department,
                        activityId: activity.id
                    });
                }
                break;
                
            case 'approved_by_dpo':
                // Notify staff and department head about final approval
                const staff = users.find(u => u.id === activity.submittedBy);
                const deptHead = users.find(u => 
                    u.department === activity.department && u.role === 'department_head'
                );
                
                if (staff) {
                    this.createNotification({
                        title: 'Activity Finally Approved',
                        message: `Your submission "${activity.title}" has been finally approved by the DPO`,
                        type: 'final_approval',
                        priority: 'low',
                        recipient: staff.id,
                        recipientRole: staff.role,
                        department: activity.department,
                        activityId: activity.id
                    });
                }
                
                if (deptHead) {
                    this.createNotification({
                        title: 'Activity Finally Approved',
                        message: `"${activity.title}" from your department has been finally approved by the DPO`,
                        type: 'final_approval',
                        priority: 'low',
                        recipient: deptHead.id,
                        recipientRole: 'department_head',
                        department: activity.department,
                        activityId: activity.id
                    });
                }
                break;
                
            case 'rejected_by_head':
            case 'rejected_by_dpo':
                // Notify relevant parties about rejection
                const submitter = users.find(u => u.id === activity.submittedBy);
                if (submitter) {
                    const rejectedBy = newStatus === 'rejected_by_head' ? 'Department Head' : 'DPO';
                    this.createNotification({
                        title: `Activity Rejected by ${rejectedBy}`,
                        message: `Your submission "${activity.title}" has been rejected. Please review and resubmit if necessary.`,
                        type: 'rejection',
                        priority: 'medium',
                        recipient: submitter.id,
                        recipientRole: submitter.role,
                        department: activity.department,
                        activityId: activity.id,
                        rejectedBy: approvedBy
                    });
                }
                break;
        }
    }

    // Create sample data for testing workflow
    createSampleData() {
        // Create sample users if none exist
        const users = this.getUsers();
        if (users.length === 0) {
            // Create DPO
            this.createUser({
                username: 'dpo_admin',
                email: 'dpo@ndpc.gov',
                password: 'password123',
                role: 'dpo',
                department: 'dpo',
                firstName: 'John',
                lastName: 'Smith'
            });

            // Create department head
            this.createUser({
                username: 'it_head',
                email: 'it.head@ndpc.gov',
                password: 'password123',
                role: 'department_head',
                department: 'it',
                firstName: 'Jane',
                lastName: 'Doe'
            });

            // Create staff member
            this.createUser({
                username: 'it_staff',
                email: 'it.staff@ndpc.gov',
                password: 'password123',
                role: 'department_staff',
                department: 'it',
                firstName: 'Bob',
                lastName: 'Johnson'
            });
        }

        // Create sample activities if none exist
        const activities = this.getActivities();
        if (activities.length === 0) {
            // Create a sample activity that's approved by head and waiting for DPO
            this.createActivity({
                title: 'Data Processing Agreement Review',
                description: 'Review and approve new data processing agreement with external vendor',
                category: 'Data Processing',
                priority: 'high',
                department: 'it',
                submittedBy: 'it_staff',
                status: 'approved_by_head',
                headNotes: 'Reviewed and approved. All compliance requirements met.',
                approvedBy: 'it_head',
                approvedAt: new Date().toISOString()
            });

            // Create another pending activity
            this.createActivity({
                title: 'Privacy Impact Assessment',
                description: 'Conduct privacy impact assessment for new customer portal',
                category: 'Privacy Assessment',
                priority: 'medium',
                department: 'it',
                submittedBy: 'it_staff',
                status: 'approved_by_head',
                headNotes: 'Assessment completed. Recommend approval with minor modifications.',
                approvedBy: 'it_head',
                approvedAt: new Date().toISOString()
            });
        }
    }
}

// Global database instance - only create if it doesn't exist
if (!window.ndpcDatabase) {
    window.ndpcDatabase = new LocalDatabase();
}
window.NDPCDatabase = LocalDatabase; // Add class reference for initialization

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LocalDatabase;
}