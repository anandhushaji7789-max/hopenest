# 🚀 Hopenest API Quick Reference

## Base URL
```
http://localhost:3000/api
```

## Authentication Endpoints

### 1. Signup (Register New User)
```javascript
POST /auth/signup

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "SecurePass123!",
  "role": "user",        // "donor" | "user" | "admin"
  "address": "Optional address"
}

Response:
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user",
    "address": "Optional address"
  }
}
```

### 2. Login
```javascript
POST /auth/login

Body:
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 3. Get Current User Profile
```javascript
GET /auth/me

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

Response:
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user",
    "address": "..."
  }
}
```

## Using in Frontend

### Example: Signup
```javascript
const response = await apiRequest('/auth/signup', {
  method: 'POST',
  body: JSON.stringify({
    name: "John Doe",
    email: "john@example.com",
    phone: "1234567890",
    password: "SecurePass123!",
    role: "user",
    address: ""
  })
});

// Save token and user
setAuthToken(response.token);
setCurrentUser(response.user);
```

### Example: Login
```javascript
const response = await apiRequest('/auth/login', {
  method: 'POST',
  body: JSON.stringify({
    email: "john@example.com",
    password: "SecurePass123!"
  })
});

// Save token and user
setAuthToken(response.token);
setCurrentUser(response.user);
```

### Example: Get Current User
```javascript
const response = await apiRequest('/auth/me');
console.log(response.user);
```

### Example: Logout
```javascript
clearAuth(); // Clears token and user data
window.location.href = "nxtpage.html";
```

## Helper Functions (from config.js)

### Check if Logged In
```javascript
if (isAuthenticated()) {
  // User is logged in
} else {
  // Redirect to login
  window.location.href = "nxtpage.html";
}
```

### Get Current User
```javascript
const user = getCurrentUser();
console.log(user.name);
console.log(user.role);
```

### Get Auth Token
```javascript
const token = getAuthToken();
```

## Error Handling

```javascript
try {
  const response = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  
  // Success
  alert('Login successful!');
  
} catch (error) {
  // Handle error
  alert('Error: ' + error.message);
}
```

## Common Errors

### 401 Unauthorized
- Token is missing or invalid
- User needs to login again

### 403 Forbidden
- User doesn't have permission
- Wrong role for this endpoint

### 409 Conflict
- Email already exists (during signup)
- Try logging in instead

### 500 Internal Server Error
- Backend server issue
- Check server logs

## Role-Based Access

### Public (No Auth Required)
- `POST /auth/signup`
- `POST /auth/login`
- `GET /api/health`

### Authenticated (Any Role)
- `GET /auth/me`

### Donor Only
- `POST /donations` - Create donation
- `GET /donations/my` - Get my donations
- `PATCH /donations/:id/status` - Update status

### User Only
- `GET /donations/available` - Browse donations
- `POST /requests` - Claim a donation
- `GET /requests/my` - My requests

### Admin Only
- `GET /admin/users` - All users
- `GET /admin/donations` - All donations
- `GET /admin/requests` - All requests
- `GET /admin/stats` - Statistics
