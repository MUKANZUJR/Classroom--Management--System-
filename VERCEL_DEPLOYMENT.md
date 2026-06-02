# Environment Variables for Vercel Deployment

## Backend (.env)
```
# Database Configuration
DATABASE_URL=postgresql://user:password@host:5432/database
# OR Individual DB settings:
# DB_HOST=your-db-host.example.com
# DB_PORT=5432
# DB_USER=postgres
# DB_PASS=your-password
# DB_NAME=classroom_db
# DB_SSL=true

# JWT Configuration
JWT_SECRET=your-super-secret-key-minimum-32-characters-long
JWT_EXPIRY=30d

# Server Configuration
PORT=3001
NODE_ENV=production

# Frontend CORS
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

## Frontend (.env or .env.production)
```
VITE_API_URL=https://your-backend-api.vercel.app/api
```

## Setup Instructions for Vercel

### 1. Backend Deployment
- Push code to GitHub
- Go to https://vercel.com
- Click "New Project"
- Select the repository
- Choose "Node.js" for framework
- Set root directory to "backend/"
- Add all environment variables listed above
- Deploy

### 2. Frontend Deployment
- Create a separate Vercel project for frontend
- Set root directory to "./" (root)
- Add VITE_API_URL environment variable pointing to your deployed backend
- Deploy

### 3. Environment Variables
Add these in Vercel dashboard:
- Settings → Environment Variables
- Add each variable for the appropriate environment (Production, Preview, Development)

### 4. Database Setup
- Use a managed PostgreSQL service (e.g., Neon, Railway, AWS RDS)
- Ensure SSL connections are enabled
- Add the full DATABASE_URL to Vercel environment variables

### 5. Testing After Deployment
- Verify frontend loads correctly
- Test login flow with API endpoints
- Check database connectivity
- Monitor logs in Vercel dashboard for errors
