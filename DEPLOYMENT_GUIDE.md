# 📦 Hopenest - Deployment & Git Guide

## 🔄 Repository Management

### ✅ Files to Commit (Push to GitHub)

```
hopenest/
├── .gitignore                    ✅ Commit (tells Git what to ignore)
├── README.md                     ✅ Commit (main documentation)
├── API_REFERENCE.md              ✅ Commit (API docs)
├── LOGIN_SIGNUP_GUIDE.md         ✅ Commit (guide)
├── WINDOWS_SETUP.md              ✅ Commit (Windows guide)
├── GIT_GUIDE.md                  ✅ Commit (this file)
├── setup-windows.ps1             ✅ Commit (Windows PowerShell script)
├── setup-windows.bat             ✅ Commit (Windows batch script)
│
├── backend/
│   ├── server.js                 ✅ Commit (Express server)
│   ├── database.js               ✅ Commit (database manager)
│   ├── package.json              ✅ Commit (dependencies list)
│   ├── .env.example              ✅ Commit (config template)
│   ├── README.md                 ✅ Commit (backend docs)
│   │
│   ├── .env                      ❌ DON'T commit (secrets)
│   ├── hopenest.db               ❌ DON'T commit (database)
│   ├── node_modules/             ❌ DON'T commit (dependencies)
│   └── package-lock.json         ⚠️  Optional (see note below)
│
└── hopenest-appp/
    ├── *.html                    ✅ Commit (all HTML files)
    ├── assets/
    │   ├── css/*.css             ✅ Commit (stylesheets)
    │   ├── js/*.js               ✅ Commit (JavaScript files)
    │   └── img/*                 ✅ Commit (images)
    └── user-flow/                ✅ Commit (all user flow files)
```

### ❌ Files to NEVER Commit

1. **node_modules/** - Too large (~200MB+), recreated with `npm install`
2. **.env** - Contains secrets (JWT_SECRET, passwords)
3. **hopenest.db** - Contains user data, privacy issue
4. **.DS_Store** - macOS system files
5. **Thumbs.db** - Windows thumbnail cache
6. **npm-debug.log** - Error logs

### ⚠️ package-lock.json

**Current status:** In `.gitignore` (not committed)

**Options:**
- **Option 1 (Current):** Don't commit
  - Pros: Smaller repo, less conflicts
  - Cons: May get slightly different package versions
  
- **Option 2:** Commit it
  - Pros: Exact same package versions for everyone
  - Cons: More merge conflicts in teams
  - To enable: Remove from `.gitignore`

**Recommendation for college project:** Keep current (don't commit)

---

## 🪟 Windows Setup Process

### For Team Members Using Windows:

1. **Clone the repository:**
   ```powershell
   git clone https://github.com/anandhushaji7789-max/hopenest.git
   cd hopenest
   ```

2. **Install Node.js:**
   - Download from https://nodejs.org/
   - Install LTS version
   - Restart terminal

3. **Run automatic setup:**
   ```powershell
   # PowerShell
   .\setup-windows.ps1
   
   # Or Command Prompt
   setup-windows.bat
   ```

4. **Or manual setup:**
   ```powershell
   cd backend
   npm install
   npm start
   ```

5. **Open frontend:**
   - Open `hopenest-appp\index.html` in browser
   - Or use Live Server in VS Code

**See `WINDOWS_SETUP.md` for detailed instructions!**

---

## 🍎 macOS Setup Process

### For Team Members Using macOS:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anandhushaji7789-max/hopenest.git
   cd hopenest
   ```

2. **Install Node.js:**
   ```bash
   brew install node
   ```

3. **Setup backend:**
   ```bash
   cd backend
   npm install
   npm start
   ```

4. **Open frontend:**
   ```bash
   open hopenest-appp/index.html
   ```

---

## 📝 First-Time Setup Checklist

### For the Person Setting Up the Repo:

- [x] Create `.gitignore` file
- [x] Create backend code
- [x] Create frontend code
- [x] Create documentation files
- [x] Create setup scripts
- [x] Create `.env.example`
- [ ] Push to GitHub

### For Team Members Cloning:

- [ ] Clone repository
- [ ] Install Node.js
- [ ] Run `npm install` in backend folder
- [ ] Create `.env` file (copy from `.env.example`)
- [ ] Start backend server
- [ ] Open frontend in browser
- [ ] Test login/signup

---

## 🚀 Deployment Workflow

### Daily Git Workflow:

**Morning (Start of work):**
```bash
git pull origin main
```

**During work:**
```bash
# Make changes
# Test locally
```

**End of day (or after feature complete):**
```bash
git status                          # Check what changed
git add .                          # Stage all changes
git commit -m "Descriptive message" # Commit
git push origin main               # Push to GitHub
```

### When Multiple People Work on Same Files:

**Always pull before push:**
```bash
git pull origin main  # Get latest changes
# Resolve any conflicts if needed
git push origin main  # Push your changes
```

---

## 🔒 Security Best Practices

### Never Commit These:

```
❌ backend/.env
❌ backend/hopenest.db
❌ backend/node_modules/
❌ Any passwords or API keys
❌ User data
```

### Always Check Before Commit:

```bash
git status    # What's being committed?
git diff      # What changed?
```

### If You Accidentally Commit Secrets:

**Immediate action:**
```bash
# Remove from Git
git rm --cached backend/.env
git commit -m "Remove .env from Git"
git push

# Change the secret immediately
# Edit backend/.env and change JWT_SECRET
```

---

## 📊 What Each Person Needs

### Person 1 (You - macOS):
- ✅ Full repository with backend
- ✅ Node.js installed
- ✅ Can push/pull to GitHub

### Person 2+ (Windows Users):
- ✅ Clone repository from GitHub
- ✅ Install Node.js (from nodejs.org)
- ✅ Run setup script or `npm install`
- ✅ Create own `.env` file
- ✅ Can push/pull to GitHub

### Everyone Needs:
- Git installed
- GitHub account
- Node.js installed
- Code editor (VS Code recommended)

---

## 📦 Package Management

### What Happens with npm install:

```bash
npm install
```

This reads `package.json` and installs:
- express
- cors
- sql.js
- bcrypt
- jsonwebtoken
- dotenv

Downloads to `node_modules/` folder (~50MB)

### Why This Works Across Platforms:

- `package.json` lists what packages are needed
- npm downloads them for your OS
- Node.js packages are cross-platform
- Same code works on Windows, macOS, Linux

---

## 🎯 Quick Reference

### Clone and Setup (New Team Member):
```bash
# Clone
git clone https://github.com/anandhushaji7789-max/hopenest.git
cd hopenest

# Setup backend (Windows)
cd backend
npm install

# Create .env file
copy .env.example .env    # Windows
# or
cp .env.example .env      # macOS/Linux

# Start server
npm start
```

### Daily Development:
```bash
# Pull latest changes
git pull

# Make changes
# Test

# Commit and push
git add .
git commit -m "Your message"
git push
```

### Before Committing:
```bash
git status          # What changed?
git diff           # See exact changes
git add .          # Stage changes
git commit         # Commit with message
git push           # Push to GitHub
```

---

## 📚 Important Files Explained

| File | Purpose | Commit? |
|------|---------|---------|
| `.gitignore` | Tell Git what to ignore | ✅ Yes |
| `package.json` | List dependencies | ✅ Yes |
| `.env` | Secrets/config | ❌ No |
| `.env.example` | Config template | ✅ Yes |
| `node_modules/` | Installed packages | ❌ No |
| `*.db` | Database files | ❌ No |
| `*.js`, `*.html`, `*.css` | Source code | ✅ Yes |
| `README.md` | Documentation | ✅ Yes |

---

## 🆘 Troubleshooting

### "I committed node_modules by mistake!"

```bash
# Remove from Git
git rm -r --cached backend/node_modules
git commit -m "Remove node_modules"
git push
```

### "I committed my .env file!"

```bash
# Remove from Git
git rm --cached backend/.env
git commit -m "Remove .env"
git push

# IMPORTANT: Change your JWT_SECRET immediately!
```

### "Windows user can't run the server"

1. Check Node.js installed: `node --version`
2. Check in backend folder: `cd backend`
3. Install dependencies: `npm install`
4. Check .env exists: `dir .env`
5. Start server: `npm start`

See `WINDOWS_SETUP.md` for detailed help!

---

## ✅ Pre-Commit Checklist

Before every commit, verify:

- [ ] Code works locally
- [ ] Server starts without errors
- [ ] No console errors in browser
- [ ] No `.env` file in changes
- [ ] No `node_modules/` in changes
- [ ] No `.db` files in changes
- [ ] Meaningful commit message
- [ ] Pulled latest changes (`git pull`)

---

## 📖 Additional Resources

- **Windows Setup:** See `WINDOWS_SETUP.md`
- **API Documentation:** See `API_REFERENCE.md`
- **Git Guide:** See `GIT_GUIDE.md`
- **Login/Signup Guide:** See `LOGIN_SIGNUP_GUIDE.md`

---

**Remember:** 
- ✅ DO commit source code
- ❌ DON'T commit secrets or dependencies
- 📚 When in doubt, check the guides!

**Good luck with your college project! 🎓**
