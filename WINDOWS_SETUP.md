# 🪟 Hopenest - Windows Setup Guide

Complete guide for setting up and running Hopenest on Windows.

## 📋 Prerequisites

1. **Windows 10 or Windows 11**
2. **Node.js** (v18 or higher)
3. **Git** (optional, for cloning)
4. **A modern web browser** (Chrome, Edge, Firefox)

---

## 🚀 Installation Methods

### Method 1: Automatic Setup (Recommended)

#### Using PowerShell (Recommended)
1. **Open PowerShell as Administrator**
   - Press `Win + X`
   - Select "Windows PowerShell (Admin)" or "Terminal (Admin)"

2. **Navigate to project folder**
   ```powershell
   cd C:\path\to\hopenest
   ```

3. **Run setup script**
   ```powershell
   .\setup-windows.ps1
   ```

4. **If you get execution policy error:**
   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\setup-windows.ps1
   ```

#### Using Command Prompt
1. **Open Command Prompt as Administrator**
   - Press `Win + R`
   - Type `cmd` and press `Ctrl + Shift + Enter`

2. **Navigate to project folder**
   ```cmd
   cd C:\path\to\hopenest
   ```

3. **Run setup script**
   ```cmd
   setup-windows.bat
   ```

### Method 2: Manual Setup

#### Step 1: Install Node.js
1. Go to https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. **Check "Automatically install necessary tools"** during installation
5. Restart your computer

#### Step 2: Verify Installation
Open Command Prompt or PowerShell:
```cmd
node --version
npm --version
```
Both commands should show version numbers.

#### Step 3: Install Dependencies
```cmd
cd C:\path\to\hopenest\backend
npm install
```

Wait for all packages to install (may take a few minutes).

#### Step 4: Create .env File
In the `backend` folder, create a file named `.env` with:
```
PORT=3000
JWT_SECRET=hopenest_secret_key_change_this_in_production
DATABASE_PATH=./hopenest.db
```

---

## ▶️ Running the Application

### Start Backend Server

**Option 1: Using Command Prompt/PowerShell**
```cmd
cd backend
npm start
```

**Option 2: Using VS Code**
1. Open the project in VS Code
2. Open terminal (`Ctrl + ~`)
3. Run:
   ```cmd
   cd backend
   npm start
   ```

You should see:
```
✅ Server running on port 3000
✅ Database initialized
✅ CORS enabled
```

**Keep this terminal window open!**

### Open Frontend

**Option 1: Double-click**
1. Navigate to `hopenest-appp` folder
2. Right-click `index.html`
3. Select "Open with" → Your browser

**Option 2: Using Live Server (Recommended)**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

**Option 3: Using Command**
```cmd
start hopenest-appp\index.html
```

---

## 🧪 Testing

### Quick Test
1. Backend should be running
2. Open: `hopenest-appp\test-api.html` in browser
3. Click each test button:
   - ✅ Test Server
   - ✅ Sign Up
   - ✅ Login
   - ✅ Show Current User

### Full App Test
1. Open `hopenest-appp\index.html`
2. Wait for splash screen (3 seconds)
3. Click "Sign up"
4. Select role: User, Donor, or Admin
5. Fill signup form
6. Login with your credentials
7. Access your dashboard

---

## 🐛 Common Issues on Windows

### Issue 1: "node is not recognized"

**Problem:** Node.js not in PATH
**Solution:**
1. Restart your terminal/computer
2. Reinstall Node.js
3. Or manually add to PATH:
   - Search "Environment Variables"
   - Edit "Path"
   - Add: `C:\Program Files\nodejs\`

### Issue 2: "npm install fails"

**Problem:** Permission issues
**Solution:**
```powershell
# Run PowerShell as Administrator
cd backend
npm cache clean --force
npm install
```

### Issue 3: "Cannot run scripts"

**Problem:** PowerShell execution policy
**Solution:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Issue 4: Port 3000 already in use

**Problem:** Another app using port 3000
**Solution:**

**Find and kill the process:**
```cmd
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

**Or change port in `.env`:**
```
PORT=3001
```

### Issue 5: CORS errors

**Problem:** Backend URL mismatch
**Solution:**
1. Check backend is running on `http://localhost:3000`
2. Check `hopenest-appp\assets\js\config.js`
3. Make sure BASE_URL is correct

### Issue 6: Database errors

**Problem:** Corrupted database
**Solution:**
1. Stop the server (`Ctrl + C`)
2. Delete `backend\hopenest.db`
3. Restart server (will recreate database)

---

## 📁 Windows-Specific Notes

### File Paths
- Windows uses backslashes: `C:\Users\...`
- In code, use forward slashes: `./backend/server.js`

### Line Endings
- Windows uses CRLF (`\r\n`)
- Unix/Mac uses LF (`\n`)
- Git handles this automatically

### Firewall
If prompted, **allow Node.js** through Windows Firewall.

### Antivirus
Some antivirus software may flag `node.exe`. Add it to exceptions.

---

## 🎯 Development Workflow

### Daily Development (Windows)

1. **Start Backend**
   ```cmd
   cd backend
   npm start
   ```

2. **Open Frontend**
   - Use Live Server in VS Code
   - Or open `index.html` in browser

3. **Make Changes**
   - Edit code in VS Code
   - Save file
   - Refresh browser

4. **Stop Backend**
   - Press `Ctrl + C` in terminal

### Git Workflow (Windows)

```cmd
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Your message"

# Push
git push origin main
```

---

## 🔧 Tools for Windows Development

### Recommended Tools
1. **VS Code** - Code editor
   - Install extensions:
     - Live Server
     - ESLint
     - Prettier

2. **Windows Terminal** - Better terminal
   - Download from Microsoft Store

3. **Git Bash** - Unix-like commands on Windows
   - Included with Git installation

4. **Postman** - API testing
   - Download from https://postman.com/

---

## 📦 Package Management

### npm Commands (Windows)
```cmd
# Install dependencies
npm install

# Start server
npm start

# Install specific package
npm install package-name

# Update packages
npm update

# Check outdated packages
npm outdated
```

---

## 🔐 Security on Windows

1. **Never commit**:
   - `node_modules\` folder
   - `.env` file
   - `hopenest.db` file

2. **Check .gitignore**:
   ```
   node_modules/
   .env
   *.db
   ```

3. **Keep Node.js updated**:
   ```cmd
   node --version
   # Update from https://nodejs.org/
   ```

---

## 🆘 Getting Help

### Check Logs
Backend logs appear in the terminal where you ran `npm start`.

### Debug Mode
```cmd
set DEBUG=*
npm start
```

### Clear Cache
```cmd
npm cache clean --force
rd /s /q node_modules
npm install
```

---

## ✅ Quick Reference

### Start Everything (Windows)
```cmd
REM Terminal 1: Start backend
cd backend
npm start

REM Terminal 2: Or use Live Server for frontend
```

### URLs
- Backend: `http://localhost:3000`
- Frontend: `http://127.0.0.1:5500` (Live Server)
- Test Page: `http://127.0.0.1:5500/test-api.html`

### Key Commands
```cmd
node --version          # Check Node.js
npm --version          # Check npm
npm install            # Install dependencies
npm start              # Start server
npm list               # List installed packages
```

---

**Need more help? Check the main README.md or contact the team!**

🎉 **Happy Coding on Windows!**
