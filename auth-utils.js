// Authentication Utilities for KRA Performance Management System
// This file provides authentication management functions

class AuthManager {
    constructor() {
        this.tokenKey = 'azure_access_token';
        this.userInfoKey = 'azure_user_info';
        this.tokenExpiryKey = 'azure_token_expires';
        this.refreshTokenKey = 'azure_refresh_token';
    }

    // Check if user is authenticated
    isAuthenticated() {
        const token = this.getAccessToken();
        const userInfo = this.getUserInfo();
        const tokenExpiry = this.getTokenExpiry();
        
        if (!token || !userInfo) {
            return false;
        }

        // Check if token is expired
        if (tokenExpiry && Date.now() > tokenExpiry) {
            this.logout();
            return false;
        }

        return true;
    }

    // Get access token
    getAccessToken() {
        return localStorage.getItem(this.tokenKey);
    }

    // Get user information
    getUserInfo() {
        const userInfo = localStorage.getItem(this.userInfoKey);
        return userInfo ? JSON.parse(userInfo) : null;
    }

    // Get token expiry time
    getTokenExpiry() {
        const expiry = localStorage.getItem(this.tokenExpiryKey);
        return expiry ? parseInt(expiry) : null;
    }

    // Get refresh token
    getRefreshToken() {
        return localStorage.getItem(this.refreshTokenKey);
    }

    // Store authentication data
    storeAuthData(token, userInfo, expiresIn = 3600) {
        const expiryTime = Date.now() + (expiresIn * 1000);
        
        localStorage.setItem(this.tokenKey, token);
        localStorage.setItem(this.userInfoKey, JSON.stringify(userInfo));
        localStorage.setItem(this.tokenExpiryKey, expiryTime.toString());
    }

    // Store refresh token
    storeRefreshToken(refreshToken) {
        localStorage.setItem(this.refreshTokenKey, refreshToken);
    }

    // Logout user
    logout() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userInfoKey);
        localStorage.removeItem(this.tokenExpiryKey);
        localStorage.removeItem(this.refreshTokenKey);
        
        // Redirect to login page
        window.location.href = 'index.html';
    }

    // Check if token needs refresh
    needsTokenRefresh() {
        const expiry = this.getTokenExpiry();
        if (!expiry) return false;
        
        // Refresh if token expires in less than 5 minutes
        const fiveMinutes = 5 * 60 * 1000;
        return (expiry - Date.now()) < fiveMinutes;
    }

    // Get user roles
    getUserRoles() {
        const userInfo = this.getUserInfo();
        return userInfo ? userInfo.roles || [] : [];
    }

    // Check if user has specific role
    hasRole(role) {
        const roles = this.getUserRoles();
        return roles.includes(role);
    }

    // Check if user has any of the specified roles
    hasAnyRole(roles) {
        const userRoles = this.getUserRoles();
        return roles.some(role => userRoles.includes(role));
    }

    // Get user department
    getUserDepartment() {
        const userInfo = this.getUserInfo();
        return userInfo ? userInfo.department : null;
    }

    // Get user email
    getUserEmail() {
        const userInfo = this.getUserInfo();
        return userInfo ? userInfo.email : null;
    }

    // Get user name
    getUserName() {
        const userInfo = this.getUserInfo();
        return userInfo ? userInfo.name : null;
    }

    // Get employee ID
    getEmployeeId() {
        const userInfo = this.getUserInfo();
        return userInfo ? userInfo.employeeId : null;
    }

    // Redirect to login if not authenticated
    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }

    // Redirect to login if user doesn't have required role
    requireRole(role) {
        if (!this.requireAuth()) {
            return false;
        }
        
        if (!this.hasRole(role)) {
            alert('Access denied. You do not have the required permissions.');
            window.location.href = 'website.html';
            return false;
        }
        
        return true;
    }

    // Redirect to login if user doesn't have any of the required roles
    requireAnyRole(roles) {
        if (!this.requireAuth()) {
            return false;
        }
        
        if (!this.hasAnyRole(roles)) {
            alert('Access denied. You do not have the required permissions.');
            window.location.href = 'website.html';
            return false;
        }
        
        return true;
    }

    // Update user info
    updateUserInfo(newUserInfo) {
        const currentUserInfo = this.getUserInfo();
        const updatedUserInfo = { ...currentUserInfo, ...newUserInfo };
        localStorage.setItem(this.userInfoKey, JSON.stringify(updatedUserInfo));
    }

    // Get authentication status for display
    getAuthStatus() {
        if (!this.isAuthenticated()) {
            return {
                authenticated: false,
                message: 'Not authenticated'
            };
        }

        const userInfo = this.getUserInfo();
        const expiry = this.getTokenExpiry();
        const timeLeft = expiry ? expiry - Date.now() : 0;

        return {
            authenticated: true,
            user: userInfo,
            tokenExpiresIn: Math.max(0, Math.floor(timeLeft / 1000)), // seconds
            needsRefresh: this.needsTokenRefresh()
        };
    }

    // Initialize authentication check on page load
    init() {
        // Check authentication status on page load
        if (!this.isAuthenticated()) {
            // Don't redirect if we're already on the login page
            if (!window.location.pathname.includes('index.html') && 
                !window.location.pathname.includes('auth-callback.html')) {
                window.location.href = 'index.html';
            }
        }
    }
}

// Create global auth manager instance
const authManager = new AuthManager();

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    authManager.init();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthManager;
}
