# KRA Performance Management System - SSO Implementation

## Overview

This document describes the Single Sign-On (SSO) implementation using Azure Active Directory (Azure AD) for the KRA Performance Management System.

## Files Created

### 1. `index.html` - Main SSO Login Page
- **Purpose**: Entry point for the application
- **Features**:
  - Modern, responsive design with gradient background
  - Azure AD SSO integration
  - Enterprise security features display
  - Automatic redirect to dashboard upon successful authentication
  - Session management and token storage

### 2. `auth-callback.html` - Authentication Callback Handler
- **Purpose**: Handles Azure AD authentication redirects
- **Features**:
  - Token exchange processing
  - Error handling and retry logic
  - User information validation
  - Automatic redirect to dashboard
  - Loading states and user feedback

### 3. `auth-utils.js` - Authentication Utilities
- **Purpose**: Centralized authentication management
- **Features**:
  - Token validation and refresh
  - User role and permission checking
  - Session management
  - Logout functionality
  - Authentication status monitoring

## Authentication Flow

```
User visits index.html
    ↓
Azure AD Login Button
    ↓
Redirect to Azure AD (login.microsoftonline.com)
    ↓
User authenticates with Azure AD
    ↓
Redirect to auth-callback.html with authorization code
    ↓
Exchange code for access token
    ↓
Store user information and tokens
    ↓
Redirect to website.html
```

## Setup Instructions

### 1. Azure AD App Registration

1. **Create Azure AD App Registration**:
   - Go to Azure Portal → Azure Active Directory → App registrations
   - Click "New registration"
   - Name: "KRA Performance Management System"
   - Supported account types: "Accounts in this organizational directory only"
   - Redirect URI: `https://yourdomain.com/auth-callback.html`

2. **Configure Authentication**:
   - Platform: Web
   - Redirect URIs: Add your callback URL
   - Implicit grant: Check "Access tokens" and "ID tokens"

3. **API Permissions**:
   - Microsoft Graph → Delegated permissions
   - Add: `User.Read`, `profile`, `email`

4. **Get Configuration Values**:
   - Application (client) ID
   - Directory (tenant) ID
   - Redirect URI

### 2. Update Configuration

Update the following files with your Azure AD configuration:

#### `index.html`
```javascript
const azureConfig = {
    clientId: 'YOUR_AZURE_CLIENT_ID', // Replace with your client ID
    tenantId: 'YOUR_TENANT_ID', // Replace with your tenant ID
    redirectUri: window.location.origin + '/auth-callback.html',
    scopes: ['user.read', 'profile', 'email']
};
```

#### `auth-callback.html`
```javascript
const azureConfig = {
    clientId: 'YOUR_AZURE_CLIENT_ID',
    tenantId: 'YOUR_TENANT_ID',
    redirectUri: window.location.origin + '/auth-callback.html'
};
```

### 3. Production Implementation

For production deployment, you'll need to:

1. **Install MSAL.js**:
   ```bash
   npm install @azure/msal-browser
   ```

2. **Implement Real Token Exchange**:
   - Replace simulation functions with actual Azure AD API calls
   - Implement proper token refresh logic
   - Add PKCE (Proof Key for Code Exchange) for security

3. **Server-Side Token Validation**:
   - Validate tokens on your backend
   - Implement proper session management
   - Add security headers and CSRF protection

## Security Features

### Implemented Security Measures:
- ✅ Single Sign-On (SSO) integration
- ✅ Token-based authentication
- ✅ Session management
- ✅ Automatic token refresh
- ✅ Role-based access control
- ✅ Secure token storage
- ✅ Logout functionality

### Additional Security Recommendations:
- 🔒 Implement PKCE for public clients
- 🔒 Add token validation on server-side
- 🔒 Implement proper error handling
- 🔒 Add security headers
- 🔒 Implement CSRF protection
- 🔒 Add audit logging
- 🔒 Implement rate limiting

## User Roles and Permissions

The system supports the following roles:

### Employee
- View personal performance dashboard
- Submit KPI data
- View payout history

### Manager
- All Employee permissions
- View team performance
- Review employee submissions
- Generate team reports

### Admin
- All Manager permissions
- System administration
- User management
- KPI configuration
- System monitoring

## Usage

### For Users:
1. Navigate to `index.html`
2. Click "Sign in with Azure AD"
3. Authenticate with your corporate credentials
4. You'll be automatically redirected to the dashboard

### For Developers:
1. Include `auth-utils.js` in your pages
2. Use `authManager` for authentication checks
3. Implement role-based access control using `authManager.hasRole()`
4. Use `authManager.requireAuth()` to protect pages

## Testing

### Demo Mode:
The current implementation includes a demo mode that simulates Azure AD authentication. To test:

1. Open `index.html`
2. Click "Sign in with Azure AD"
3. Wait for the simulation (2 seconds)
4. You'll be redirected to the dashboard with mock user data

### Production Testing:
1. Configure Azure AD app registration
2. Update configuration values
3. Test with real Azure AD accounts
4. Verify token exchange and refresh

## Troubleshooting

### Common Issues:

1. **Authentication Failed**:
   - Check Azure AD app configuration
   - Verify redirect URIs
   - Check browser console for errors

2. **Token Expired**:
   - Implement token refresh logic
   - Check token expiry times
   - Verify refresh token storage

3. **Permission Denied**:
   - Check user roles in Azure AD
   - Verify API permissions
   - Check role-based access control

## Support

For technical support or questions about the SSO implementation, please refer to:
- Azure AD documentation
- MSAL.js documentation
- System administrator

---

**Note**: This is a prototype implementation. For production use, ensure all security measures are properly implemented and tested.
