# 🌟 Hopenest - Food Donation App

A full-stack web application for connecting food donors with those in need.

## 📋 Prerequisites

### For All Platforms
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- A modern web browser (Chrome, Firefox, Edge, Safari)

## 🚀 Quick Start

### For Windows Users

#### Option 1: Automatic Setup (PowerShell)
1. Open PowerShell as Administrator
2. Navigate to the project folder:
   ```powershell
   cd path\to\hopenests
   ```
3. Run the setup script:
   ```powershell
   .\setup-windows.ps1
   ```

#### Option 2: Manual Setup
1. **Install Node.js**
   - Download from https://nodejs.org/
   - Run the installer
   - Restart your terminal

2. **Clone the Repository**
   ```powershell
   git clone https://github.com/anandhushaji7789-max/hopenest.git
   cd hopenest
   ```

3. **Install Backend Dependencies**
   ```powershell
   cd backend
   npm install
   ```

4. **Start the Backend Server**
   ```powershell
   npm start
   ```
   You should see:
   ```
   ✅ Server running on port 3000
   ```

5. **Open the Frontend**
   - Open a new terminal
   - Navigate to `hopenest-appp` folder
   - Right-click on `index.html` and open with your browser
   - Or use Live Server extension in VS Code

### For macOS/Linux Users

1. **Install Node.js**
   ```bash
   # macOS (using Homebrew)
   brew install node
   
   # Ubuntu/Debian
   sudo apt install nodejs npm
   ```

2. **Clone the Repository**
   ```bash
   git clone https://github.com/anandhushaji7789-max/hopenest.git
   cd hopenest
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Start the Backend Server**
   ```bash
   npm start
   ```

5. **Open the Frontend**
   - Open `hopenest-appp/index.html` in your browser
   - Or use Live Server

## 📁 Project Structure

```
hopenest/
├── backend/                  # Backend API server
│   ├── server.js            # Express server
│   ├── database.js          # SQLite database manager
│   ├── package.json         # Dependencies
│   ├── .env                 # Configuration (not in repo)
│   └── hopenest.db          # SQLite database (created on first run)
│
├── hopenest-appp/           # Frontend application
│   ├── index.html           # Splash screen
│   ├── role.html            # Role selection
│   ├── nxtpage.html         # Login page
│   ├── donor.html           # Donor signup
│   ├── user.html            # User signup
│   ├── admin.html           # Admin signup
│   ├── test-api.html        # API testing page
│   │
│   └── assets/
│       ├── css/             # Stylesheets
│       ├── js/              # JavaScript files
│       │   ├── config.js    # API configuration
│       │   └── ...
│       └── img/             # Images
│
└── README.md                # This file
```

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `backend` folder (if it doesn't exist):

```env
PORT=3000
JWT_SECRET=your_secret_key_here
DATABASE_PATH=./hopenest.db
```

### Frontend Configuration

The frontend automatically connects to `http://localhost:3000` (backend).

If you need to change this, edit `hopenest-appp/assets/js/config.js`:
```javascript
const API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api',
  // Change to your backend URL
};
```

## 🧪 Testing

### Quick Test
1. Make sure backend is running (`npm start` in backend folder)
2. Open `hopenest-appp/test-api.html` in your browser
3. Click "Test Server" - should show ✅ status
4. Try signup and login

### Full App Test
1. Open `hopenest-appp/index.html`
2. Wait for splash screen
3. Select a role (User/Donor/Admin)
4. Fill signup form
5. Login with credentials
6. Access your dashboard

## 🎭 User Roles

### Donor
- Create food donation listings
- Manage donations
- View requests from users

### User
- Browse available donations
- Request food donations
- Track request status

### Admin
- View all users and donations
- View statistics
- Manage the platform

## 📡 API Endpoints

Backend runs on: `http://localhost:3000`

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Donations (Donor)
- `POST /api/donations` - Create donation
- `GET /api/donations/my` - My donations

### Donations (User)
- `GET /api/donations/available` - Browse donations
- `POST /api/requests` - Claim donation

### Admin
- `GET /api/admin/users` - All users
- `GET /api/admin/donations` - All donations
- `GET /api/admin/stats` - Statistics

See `API_REFERENCE.md` for detailed documentation.

## 🐛 Troubleshooting

### Backend won't start

**Problem:** `npm: command not found` or `node: command not found`
**Solution:** Install Node.js and restart your terminal

**Problem:** `Error: EADDRINUSE :::3000`
**Solution:** Port 3000 is in use. Kill the process or change PORT in `.env`

**Problem:** `Error: Cannot find module`
**Solution:** Run `npm install` in the backend folder

### Frontend can't connect to backend

**Problem:** API errors in console
**Solution:** 
1. Check backend is running (`http://localhost:3000/api/health`)
2. Check console for CORS errors
3. Make sure URLs match in `config.js`

### Database issues

**Problem:** Database errors
**Solution:** Delete `backend/hopenest.db` and restart server (will recreate)

**Happy Coding! 🎉**
