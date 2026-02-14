# PostgreSQL Installation Guide for Windows

## Option 1: Download and Install PostgreSQL (Recommended)

### Step 1: Download PostgreSQL
1. Go to: https://www.postgresql.org/download/windows/
2. Click "Download the installer"
3. Select the latest version for Windows x86-64
4. Run the downloaded installer

### Step 2: Installation Steps
1. Click "Next" through the welcome screen
2. Choose installation directory (default is fine)
3. Select components:
   - ✅ PostgreSQL Server
   - ✅ pgAdmin 4 (GUI tool)
   - ✅ Command Line Tools
4. Choose data directory (default is fine)
5. **Set a password for the postgres superuser** (REMEMBER THIS!)
6. Port: 5432 (default)
7. Locale: Default locale
8. Click "Next" and then "Finish"

### Step 3: Add PostgreSQL to PATH
1. Open System Environment Variables
2. Edit "Path" variable
3. Add: `C:\Program Files\PostgreSQL\16\bin` (adjust version number)
4. Click OK
5. **Restart PowerShell**

### Step 4: Create Database
```powershell
# Open a NEW PowerShell window
createdb -U postgres campusgig
```

### Step 5: Import Schema
```powershell
cd C:\Users\sagar\.gemini\antigravity\scratch\campusgig-bengaluru
psql -U postgres -d campusgig -f backend\schema.sql
```

### Step 6: Update .env File
Update `backend/.env`:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/campusgig
```

---

## Option 2: Use SQLite (Simpler, No Installation)

I can modify the app to use SQLite instead - it's much simpler:
- ✅ No installation needed
- ✅ Database is just a file
- ✅ Perfect for development
- ❌ Not ideal for production

Let me know which option you prefer!
