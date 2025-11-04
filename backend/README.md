# Hopenest Backend Server

## Setup Instructions

### 1. Install Dependencies

**macOS/Linux:**
```bash
cd backend
npm install
```

**Windows (Command Prompt):**
```cmd
cd backend
npm install
```

**Windows (PowerShell):**
```powershell
cd backend
npm install
```

### 2. Start the Server

**macOS/Linux:**
```bash
npm start
```

**Windows:**
```cmd
npm start
```

For development with auto-restart:
```bash
npm run dev
```

**Note for Windows users:** If you get "command not found" errors, make sure Node.js is installed and in your PATH. See `WINDOWS_SETUP.md` for detailed instructions

## API Documentation

### Base URL
`http://localhost:3000`

### Authentication
Most endpoints require a JWT token. Include it in the Authorization header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### Endpoints

#### Auth
- **POST** `/api/auth/signup` - Register new user
- **POST** `/api/auth/login` - Login
- **GET** `/api/auth/me` - Get current user profile

#### Donations (Donor)
- **POST** `/api/donations` - Create donation
- **GET** `/api/donations/my` - Get my donations
- **PATCH** `/api/donations/:id/status` - Update donation status

#### Donations (User)
- **GET** `/api/donations/available` - Get available donations
- **GET** `/api/donations/:id` - Get donation details

#### Requests
- **POST** `/api/requests` - Claim a donation
- **GET** `/api/requests/my` - Get my requests

#### Admin
- **GET** `/api/admin/users` - Get all users
- **GET** `/api/admin/donations` - Get all donations
- **GET** `/api/admin/requests` - Get all requests
- **GET** `/api/admin/stats` - Get statistics

## Database
SQLite database file: `hopenest.db` (created automatically)

## Environment Variables
Edit `.env` file to customize:
- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - Secret key for JWT tokens
- `DATABASE_PATH` - Path to SQLite database file
