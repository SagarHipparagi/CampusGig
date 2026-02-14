# CampusGig Bengaluru - Student Gig Marketplace

A production-ready full-stack web application connecting Bengaluru college students with short-term event gigs.

## 🚀 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS with strict 8px spacing system
- Axios
- React Router (role-based routing)
- Inter font

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT authentication
- bcrypt password hashing
- MVC architecture

### Deployment
- Backend: Render Web Service
- Frontend: Render Static Site
- Database: Render PostgreSQL

## 📋 Features

### Student Features
- Create profile with college and preferred Bengaluru areas
- Add availability (date + time slot)
- Browse jobs with filters (area, date, time)
- Apply for jobs (duplicate prevention)
- View application status (Pending, Selected, Rejected)

### Employer Features
- Create business profile
- Post jobs with details (title, date, time, area, pay, workers needed)
- View job applicants
- Select or reject students
- Close jobs

### Admin Features
- View all users
- Activate/deactivate users
- View all jobs
- Mark jobs as completed
- View all applications

## 🛠️ Setup Instructions

### Prerequisites
- Node.js v16+
- PostgreSQL

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/campusgig
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

4. Set up PostgreSQL database:
```bash
# Create database
createdb campusgig

# Run schema
psql campusgig < schema.sql
```

5. Start server:
```bash
npm start
```

Server runs on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm run dev
```

Frontend runs on http://localhost:5173

## 🎨 Design System

### Spacing (8px increments only)
- 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 80px, 96px

### Typography
- Font: Inter (Google Fonts)
- Primary text: #222222
- Secondary text: #717171

### Colors
- White background
- Subtle gray sections (#F7F7F7)
- Soft shadows only
- Border radius: 8-12px

### Layout
- Max container width: 1280px
- Consistent horizontal padding: 24px
- Section padding: 48-64px

## 📦 Deployment to Render

### Backend Deployment

1. Push code to Git repository

2. Create new Web Service on Render:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables from `.env.example`

3. Create PostgreSQL database on Render

4. Update `DATABASE_URL` with Render PostgreSQL connection string

5. Run schema.sql on Render database

### Frontend Deployment

1. Create new Static Site on Render:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Add environment variable: `VITE_API_URL=https://your-backend-url.onrender.com/api`

## 🔐 Default Credentials

You'll need to register users through the application. Admin users must be created directly in the database.

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile (protected)

### Student
- `GET /api/student/profile` - Get student profile
- `PUT /api/student/profile` - Update student profile
- `GET /api/student/availability` - Get availability
- `POST /api/student/availability` - Add availability
- `DELETE /api/student/availability/:id` - Delete availability
- `GET /api/student/jobs` - Browse jobs (with filters)
- `POST /api/student/applications` - Apply to job
- `GET /api/student/applications` - Get my applications

### Employer
- `GET /api/employer/profile` - Get employer profile
- `PUT /api/employer/profile` - Update employer profile
- `POST /api/employer/jobs` - Post new job
- `GET /api/employer/jobs` - Get my jobs
- `GET /api/employer/jobs/:jobId/applicants` - Get job applicants
- `PUT /api/employer/applications/:applicationId` - Update application status
- `POST /api/employer/jobs/:jobId/close` - Close job

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:userId/status` - Toggle user active status
- `GET /api/admin/jobs` - Get all jobs
- `POST /api/admin/jobs/:jobId/complete` - Mark job completed
- `GET /api/admin/applications` - Get all applications

## 🙏 Acknowledgments

Built with professional SaaS design principles inspired by Airbnb's design language.
