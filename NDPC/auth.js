// Enhanced Authentication System for NDPC Platform
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.database = window.ndpcDatabase;
        this.userRoles = {
            dpo: 'Data Protection Officer',
            department_head: 'Department Head',
            department_staff: 'Department Staff'
        };
        this.initializeSystem();
    }

    initializeSystem() {
        // Check if system needs initial setup
        if (!this.database.isSystemInitialized()) {
            console.log('System not initialized. DPO account required.');
        }
        
        // Load current user if exists
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    }

    // User Registration
    register(userData) {
        try {
            // Validate required fields
            if (!userData.email || !userData.password || !userData.name || !userData.role) {
                throw new Error('All fields are required');
            }

            // Check if email already exists
            if (this.database.getUserByEmail(userData.email)) {
                throw new Error('Email already exists');
            }

            // Role-specific validation
            if (userData.role === 'dpo') {
                // Only allow one DPO account
                if (this.database.isDPOExists()) {
                    throw new Error('DPO account already exists. Only one DPO account is allowed.');
                }
            }

            if (userData.role === 'department_head') {
                // Check if department already has a head
                if (!userData.department) {
                    throw new Error('Department is required for department head');
                }
                
                const existingHead = this.database.getDepartmentHead(userData.department);
                if (existingHead) {
                    throw new Error('This department already has a head. Only one head per department is allowed.');
                }
            }

            if (userData.role === 'department_staff') {
                if (!userData.department) {
                    throw new Error('Department is required for department staff');
                }
            }

            // Create user in database
            const newUser = this.database.createUser(userData);
            
            console.log('User registered successfully:', newUser.email);
            return {
                success: true,
                message: 'User registered successfully',
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    name: newUser.name,
                    role: newUser.role,
                    department: newUser.department
                }
            };
        } catch (error) {
            console.error('Registration error:', error.message);
            return {
                success: false,
                message: error.message
            };
        }
    }

    // User Login
    login(email, password) {
        try {
            const user = this.database.authenticateUser(email, password);
            
            if (user) {
                this.currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                console.log('Login successful:', user.email);
                return {
                    success: true,
                    message: 'Login successful',
                    user: user,
                    redirectUrl: this.getRedirectUrl(user.role, user.department)
                };
            } else {
                throw new Error('Invalid email or password');
            }
        } catch (error) {
            console.error('Login error:', error.message);
            return {
                success: false,
                message: error.message
            };
        }
    }

    // Get redirect URL based on role
    getRedirectUrl(role, department) {
        switch (role) {
            case 'dpo':
                return 'preview.html';
            case 'department_head':
            case 'department_staff':
                return `department-splash.html?dept=${department}`;
            default:
                return 'login.html';
        }
    }

    // Logout
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        console.log('User logged out');
        return {
            success: true,
            message: 'Logged out successfully'
        };
    }

    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check user role
    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    // Check if user can access department
    canAccessDepartment(departmentId) {
        if (!this.currentUser) return false;
        
        if (this.currentUser.role === 'dpo') return true;
        
        return this.currentUser.department === departmentId;
    }

    // Get user permissions
    getUserPermissions() {
        if (!this.currentUser) return [];
        
        const permissions = [];
        
        switch (this.currentUser.role) {
            case 'dpo':
                permissions.push('view_all_departments', 'approve_activities', 'manage_users', 'view_reports');
                break;
            case 'department_head':
                permissions.push('view_department_activities', 'approve_staff_activities', 'submit_to_dpo', 'manage_department_staff');
                break;
            case 'department_staff':
                permissions.push('submit_activities', 'view_own_activities');
                break;
        }
        
        return permissions;
    }

    // System status checks
    isSystemInitialized() {
        return this.database.isSystemInitialized();
    }

    isDPOExists() {
        return this.database.isDPOExists();
    }

    // Get all departments (for DPO)
    getDepartments() {
        return this.database.getDepartments();
    }

    // Get department users (for DPO and department heads)
    getDepartmentUsers(departmentId) {
        if (!this.hasRole('dpo') && !this.canAccessDepartment(departmentId)) {
            throw new Error('Access denied. Insufficient permissions.');
        }
        return this.database.getDepartmentUsers(departmentId);
    }

    // Get all users (for DPO only)
    getAllUsers() {
        if (!this.hasRole('dpo')) {
            throw new Error('Access denied. DPO role required.');
        }
        return this.database.getUsers();
    }

    // Get departments with user counts (for DPO)
    getDepartmentsWithStats() {
        if (!this.hasRole('dpo')) {
            throw new Error('Access denied. DPO role required.');
        }
        
        const departments = this.database.getDepartments();
        return departments.map(dept => {
            const users = this.database.getDepartmentUsers(dept.id);
            const head = users.find(user => user.role === 'department_head');
            const staff = users.filter(user => user.role === 'department_staff');
            
            return {
                ...dept,
                headCount: head ? 1 : 0,
                staffCount: staff.length,
                totalUsers: users.length,
                hasHead: !!head,
                headName: head ? head.name : 'No Head Assigned'
            };
        });
    }

    // Validate session
    validateSession() {
        if (this.currentUser) {
            // Check if user still exists in database
            const dbUser = this.database.getUserById(this.currentUser.id);
            if (!dbUser || !dbUser.isActive) {
                this.logout();
                return false;
            }
        }
        return this.isAuthenticated();
    }
}

// Activity Management System with Approval Workflow
class ActivitySystem {
    constructor() {
        this.database = window.ndpcDatabase;
    }

    // Submit activity (staff -> head)
    submitActivity(activityData) {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        // Staff can only submit to their department head
        if (currentUser.role === 'department_staff') {
            const activity = this.database.createActivity({
                ...activityData,
                submittedBy: currentUser.id,
                department: currentUser.department,
                status: 'pending_head_approval',
                submissionLevel: 'staff_to_head'
            });
            
            return { success: true, activity, message: 'Activity submitted to department head for approval' };
        }
        
        // Department head can submit directly to DPO
        if (currentUser.role === 'department_head') {
            const activity = this.database.createActivity({
                ...activityData,
                submittedBy: currentUser.id,
                department: currentUser.department,
                status: 'pending_dpo_approval',
                submissionLevel: 'head_to_dpo'
            });
            
            return { success: true, activity, message: 'Activity submitted to DPO for approval' };
        }

        throw new Error('Invalid user role for activity submission');
    }

    // Approve activity (head -> dpo or dpo -> final)
    approveActivity(activityId, approverComments = '') {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        const activity = this.database.getActivityById(activityId);
        if (!activity) {
            throw new Error('Activity not found');
        }

        // Department head approval
        if (currentUser.role === 'department_head') {
            if (activity.status !== 'pending_head_approval' || activity.department !== currentUser.department) {
                throw new Error('Cannot approve this activity');
            }
            
            this.database.updateActivity(activityId, {
                status: 'pending_dpo_approval',
                headApprovalDate: new Date().toISOString(),
                headApprovalComments: approverComments,
                approvedByHead: currentUser.id
            });
            
            return { success: true, message: 'Activity approved and forwarded to DPO' };
        }

        // DPO final approval
        if (currentUser.role === 'dpo') {
            if (activity.status !== 'pending_dpo_approval') {
                throw new Error('Cannot approve this activity');
            }
            
            this.database.updateActivity(activityId, {
                status: 'approved',
                dpoApprovalDate: new Date().toISOString(),
                dpoApprovalComments: approverComments,
                approvedByDPO: currentUser.id
            });
            
            return { success: true, message: 'Activity approved by DPO' };
        }

        throw new Error('Insufficient permissions to approve activities');
    }

    // Reject activity
    rejectActivity(activityId, rejectionReason) {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        const activity = this.database.getActivityById(activityId);
        if (!activity) {
            throw new Error('Activity not found');
        }

        // Check permissions
        if (currentUser.role === 'department_head' && 
            (activity.status !== 'pending_head_approval' || activity.department !== currentUser.department)) {
            throw new Error('Cannot reject this activity');
        }

        if (currentUser.role === 'dpo' && activity.status !== 'pending_dpo_approval') {
            throw new Error('Cannot reject this activity');
        }

        this.database.updateActivity(activityId, {
            status: 'rejected',
            rejectionDate: new Date().toISOString(),
            rejectionReason: rejectionReason,
            rejectedBy: currentUser.id
        });

        return { success: true, message: 'Activity rejected' };
    }

    // Get user's activities
    getUserActivities(userId) {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        if (currentUser.role === 'dpo') {
            // DPO sees all activities
            return this.database.getActivities();
        }

        if (currentUser.role === 'department_head') {
            // Department head sees activities from their department
            return this.database.getActivities().filter(activity => 
                activity.department === currentUser.department
            );
        }

        if (currentUser.role === 'department_staff') {
            // Staff sees only their own activities
            return this.database.getActivities().filter(activity => 
                activity.submittedBy === currentUser.id
            );
        }

        return [];
    }

    // Get pending tasks for user
    getPendingTasks(userId) {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        if (currentUser.role === 'dpo') {
            return this.database.getActivities().filter(activity => 
                activity.status === 'pending_dpo_approval'
            );
        }

        if (currentUser.role === 'department_head') {
            return this.database.getActivities().filter(activity => 
                activity.status === 'pending_head_approval' && 
                activity.department === currentUser.department
            );
        }

        return [];
    }

    // Get pending activities for department head
    getPendingActivitiesForHead(department) {
        return this.database.getActivities().filter(activity => 
            activity.status === 'pending_head_approval' && 
            activity.department === department
        );
    }

    // Get activities based on user role and permissions
    getActivities() {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        if (currentUser.role === 'dpo') {
            // DPO sees only activities that have been approved by department heads
            return this.database.getActivities().filter(activity => 
                activity.status === 'pending_dpo_approval' || 
                activity.status === 'approved' || 
                activity.status === 'rejected'
            );
        }

        if (currentUser.role === 'department_head') {
            // Department head sees activities from their department
            return this.database.getActivities().filter(activity => 
                activity.department === currentUser.department
            );
        }

        if (currentUser.role === 'department_staff') {
            // Staff sees only their own activities
            return this.database.getActivities().filter(activity => 
                activity.submittedBy === currentUser.id
            );
        }

        return [];
    }

    // Get pending activities for approval
    getPendingActivities() {
        const auth = window.authSystem;
        const currentUser = auth.getCurrentUser();
        
        if (!currentUser) {
            throw new Error('Authentication required');
        }

        if (currentUser.role === 'dpo') {
            return this.database.getActivities().filter(activity => 
                activity.status === 'pending_dpo_approval'
            );
        }

        if (currentUser.role === 'department_head') {
            return this.database.getActivities().filter(activity => 
                activity.status === 'pending_head_approval' && 
                activity.department === currentUser.department
            );
        }

        return [];
    }
}

// Initialize global instances
window.authSystem = new AuthSystem();
window.activitySystem = new ActivitySystem();

// Utility functions for UI
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-black' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Redirect if not authenticated
function requireAuth() {
    if (!window.authSystem.isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Redirect if not DPO
function requireDPO() {
    if (!window.authSystem.hasRole('dpo')) {
        showNotification('Access denied: DPO role required', 'error');
        const currentUser = window.authSystem.getCurrentUser();
        if (currentUser && currentUser.role === 'department_head') {
            window.location.href = 'department-head-dashboard.html';
        } else {
            window.location.href = 'department-dashboard.html';
        }
        return false;
    }
    return true;
}

// Check if user has department head role
function requireDepartmentHead() {
    if (!window.authSystem.hasRole('department_head')) {
        showNotification('Access denied: Department Head role required', 'error');
        return false;
    }
    return true;
}

// Make AuthSystem available globally
window.AuthSystem = AuthSystem;