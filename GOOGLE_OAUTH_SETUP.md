# Google OAuth Setup Guide

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Name it "CampusGig Bengaluru" → Click "Create"

## Step 2: Enable Google+ API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google+ API"
3. Click it and click "Enable"

## Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. If prompted, configure OAuth consent screen:
   - User Type: External → Create
   - App name: CampusGig Bengaluru
   - User support email: Your email
   - Developer contact: Your email
   - Click "Save and Continue" through all steps
4. Back to "Create OAuth client ID":
   - Application type: Web application
   - Name: CampusGig Web Client
   - Authorized JavaScript origins:
     - http://localhost:5173
     - http://localhost:5000
   - Authorized redirect URIs:
     - http://localhost:5000/api/auth/google/callback
   - Click "Create"
5. Copy the Client ID and Client Secret

## Step 4: Add Credentials to .env

Add to `backend/.env`:
```
GOOGLE_CLIENT_ID=your-actual-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-actual-client-secret
BACKEND_URL=http://localhost:5000
```

## Step 5: Restart Backend

```bash
cd backend
npm start
```

## Test

1. Open http://localhost:5173
2. Click "Continue with Google"
3. Select your Google account
4. You should be logged in!
