# 📚 Git Best Practices for Hopenest

## ❌ What NOT to Commit

### Never commit these files/folders:

1. **node_modules/** 
   - Contains all npm packages (very large, ~200MB+)
   - Can be recreated with `npm install`
   - Already in `.gitignore`

2. **.env** 
   - Contains secrets (JWT_SECRET, database passwords)
   - Security risk if exposed
   - Each developer should have their own
   - Already in `.gitignore`

3. **Database files**
   - `*.db`, `*.sqlite`, `*.sqlite3`
   - Contains user data
   - Privacy and security risk
   - Already in `.gitignore`

4. **OS-specific files**
   - `.DS_Store` (macOS)
   - `Thumbs.db` (Windows)
   - Already in `.gitignore`

5. **IDE files**
   - `.vscode/` settings (optional)
   - `.idea/` (JetBrains)
   - Personal editor preferences

6. **Log files**
   - `*.log`
   - `npm-debug.log`
   - Already in `.gitignore`

## ✅ What TO Commit

### Always commit these:

1. **Source code**
   - `.html`, `.css`, `.js` files
   - Backend: `server.js`, `database.js`
   - Frontend: All files in `hopenest-appp/`

2. **package.json**
   - Lists dependencies
   - Others can run `npm install` to get same packages

3. **Configuration examples**
   - `.env.example` (template without secrets)
   - Create this file as a template

4. **Documentation**
   - `README.md`
   - `API_REFERENCE.md`
   - `WINDOWS_SETUP.md`
   - Any other `.md` files

5. **Setup scripts**
   - `setup-windows.ps1`
   - `setup-windows.bat`

6. **package-lock.json** (Optional)
   - Some teams commit it, some don't
   - Ensures exact same package versions
   - Currently in `.gitignore` (you can remove that line if you want)

## 🔍 Check Before Committing

### Before you commit, always:

1. **Review what you're committing:**
   ```bash
   git status
   git diff
   ```

2. **Check for secrets:**
   - No passwords, API keys, tokens
   - No personal information
   - No database files

3. **Test your code:**
   - Make sure server starts
   - Test login/signup
   - No console errors

## 📝 .gitignore Explained

Your current `.gitignore`:
```gitignore
# Node.js dependencies
node_modules/              # npm packages (don't commit)
npm-debug.log*            # npm error logs
package-lock.json         # lock file (optional)

# Environment variables
.env                      # secrets (never commit)
.env.local
.env.*.local

# Database files
*.db                      # SQLite databases
*.sqlite
*.sqlite3

# OS files
.DS_Store                 # macOS metadata
Thumbs.db                 # Windows thumbnails
Desktop.ini               # Windows folder settings

# IDE files
.vscode/                  # VS Code settings
.idea/                    # JetBrains IDE

# Logs
logs/
*.log

# Build files
dist/
build/
```

## 🚀 Git Workflow for Team

### Initial Setup (One time)

**Clone the repository:**
```bash
git clone https://github.com/anandhushaji7789-max/hopenest.git
cd hopenest
```

**Install dependencies:**
```bash
cd backend
npm install
```

**Create your .env file:**
```bash
# Copy from example (you'll create this)
cp .env.example .env
# Or manually create it
```

### Daily Workflow

**1. Before starting work:**
```bash
# Get latest changes
git pull origin main
```

**2. Make your changes:**
- Edit code
- Test locally
- Make sure it works

**3. Check what changed:**
```bash
git status
git diff
```

**4. Stage your changes:**
```bash
# Add specific files
git add filename.js

# Or add all changes
git add .
```

**5. Commit your changes:**
```bash
git commit -m "Add login functionality"
```

**Good commit messages:**
- ✅ "Add user authentication API"
- ✅ "Fix signup validation bug"
- ✅ "Update donor dashboard UI"
- ❌ "changes" (too vague)
- ❌ "asdfasdf" (meaningless)

**6. Push to GitHub:**
```bash
git push origin main
```

### When Working as a Team

**Create a branch for your feature:**
```bash
# Create and switch to new branch
git checkout -b feature/add-donations

# Make your changes
# Commit your changes
git add .
git commit -m "Add donation listing feature"

# Push your branch
git push origin feature/add-donations

# Create Pull Request on GitHub
# After review, merge to main
```

## 🔧 Common Git Commands

### Check status
```bash
git status              # See what changed
git log                 # See commit history
git log --oneline       # Compact history
```

### Undo changes
```bash
# Discard changes in file
git checkout -- filename.js

# Unstage file
git reset HEAD filename.js

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### View differences
```bash
git diff                # Changes not staged
git diff --staged       # Changes staged
git diff main..feature  # Compare branches
```

### Branches
```bash
git branch              # List branches
git branch feature-name # Create branch
git checkout main       # Switch branch
git checkout -b new     # Create and switch
git merge feature-name  # Merge branch
git branch -d feature   # Delete branch
```

## 🆘 Troubleshooting Git

### Problem: Committed sensitive file

**Solution:**
```bash
# Remove from Git but keep locally
git rm --cached backend/.env
git commit -m "Remove .env from Git"
git push

# Add to .gitignore
echo ".env" >> .gitignore
git add .gitignore
git commit -m "Add .env to gitignore"
git push
```

### Problem: Merge conflicts

**Solution:**
1. Open conflicted files
2. Look for conflict markers:
   ```
   <<<<<<< HEAD
   Your changes
   =======
   Their changes
   >>>>>>> branch-name
   ```
3. Resolve conflicts manually
4. Remove conflict markers
5. Stage and commit:
   ```bash
   git add .
   git commit -m "Resolve merge conflict"
   ```

### Problem: Need to undo changes

**Scenario 1: Before commit**
```bash
git checkout -- filename.js  # Undo changes
```

**Scenario 2: After commit (local only)**
```bash
git reset --soft HEAD~1  # Keep changes
# or
git reset --hard HEAD~1  # Discard changes
```

**Scenario 3: After push (careful!)**
```bash
git revert <commit-hash>  # Creates new commit undoing changes
```

## 📋 Checklist Before Push

- [ ] Code works locally
- [ ] No console errors
- [ ] No sensitive data (passwords, keys)
- [ ] No `node_modules/` folder
- [ ] No `.env` file
- [ ] No database files
- [ ] Meaningful commit message
- [ ] Pulled latest changes first

## 🔐 Security Reminders

1. **Never commit:**
   - Passwords
   - API keys
   - JWT secrets
   - Database files
   - User data

2. **Always use .gitignore**

3. **If you accidentally commit secrets:**
   - Remove from Git immediately
   - Change the secret/password
   - Consider the secret compromised

## 📚 Learn More

- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Remember: When in doubt, DON'T commit! Ask your team first. 🤝**
