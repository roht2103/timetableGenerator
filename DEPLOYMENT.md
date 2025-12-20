# Vercel Deployment Guide

## Prerequisites

1. Install Vercel CLI: `npm install -g vercel`
2. Have a Vercel account (sign up at https://vercel.com)
3. Have a MongoDB Atlas database (for production)

## Deployment Steps

### 1. Login to Vercel

```bash
vercel login
```

### 2. Set Environment Variables

Before deploying, add your MongoDB URI:

```bash
vercel env add MONGODB_URI
```

- When prompted, select "Production"
- Enter your MongoDB Atlas connection string

You can also add it via Vercel Dashboard:

- Go to your project settings
- Navigate to "Environment Variables"
- Add `MONGODB_URI` with your connection string

### 3. Deploy to Vercel

#### Option A: Deploy via CLI (from project root)

```bash
# First deployment
vercel

# Production deployment
vercel --prod
```

#### Option B: Deploy via GitHub

1. Push your code to GitHub
2. Go to https://vercel.com/new
3. Import your repository
4. Vercel will auto-detect the configuration
5. Add environment variables in the dashboard
6. Click "Deploy"

### 4. Configure MongoDB Atlas

Make sure your MongoDB Atlas:

1. Allows connections from anywhere (0.0.0.0/0) for Vercel
2. Has the correct database user credentials
3. Connection string format: `mongodb+srv://<username>:<password>@cluster.xxx.mongodb.net/<dbname>?retryWrites=true&w=majority`

## Project Structure for Vercel

```
timetableGenerator/
├── api/
│   └── index.js          # Serverless function entry point
├── backend/
│   └── src/
│       └── app.js        # Express app (exported)
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── vercel.json           # Vercel configuration
├── package.json          # Root package.json for build
└── .vercelignore        # Files to ignore
```

## How It Works

1. **Frontend**: Built as a static site and served from `/`
2. **Backend**: Runs as serverless functions under `/api/*`
3. **Routes**:
   - `/` → Frontend (React app)
   - `/api/*` → Backend (Express API)

## Environment Variables Needed

### Production (Vercel)

- `MONGODB_URI` - Your MongoDB Atlas connection string
- `NODE_ENV` - Automatically set to "production"

### Local Development

Create `.env` in backend folder:

```
MONGODB_URI=mongodb://localhost:27017/timetable
PORT=8080
NODE_ENV=development
```

## Testing Deployment

After deployment, test these endpoints:

- Health check: `https://your-app.vercel.app/api/health`
- Frontend: `https://your-app.vercel.app/`

## Troubleshooting

### Build Fails

- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Verify Node.js version compatibility

### API Returns 404

- Check vercel.json routes configuration
- Ensure backend routes start with `/api`

### Database Connection Fails

- Verify MongoDB Atlas allows Vercel IPs (0.0.0.0/0)
- Check MONGODB_URI environment variable
- Ensure database user has proper permissions

### Frontend Can't Connect to API

- Check `.env.production` has correct API_URL
- Verify CORS is enabled in backend
- Check browser console for errors

## Alternative: Split Deployment

If you prefer to deploy backend and frontend separately:

### Backend on Vercel

1. Create separate Vercel project for backend
2. Deploy from `backend/` directory
3. Set MONGODB_URI environment variable

### Frontend on Vercel

1. Create separate Vercel project for frontend
2. Deploy from `frontend/` directory
3. Set `REACT_APP_API_URL` to backend URL

## Commands Reference

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (preview)
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls

# Environment variables
vercel env add MONGODB_URI
vercel env ls
```

## Post-Deployment

1. Test all API endpoints
2. Verify timetable generation works
3. Check MongoDB connections
4. Monitor Vercel logs for errors
5. Set up custom domain (optional)

## Notes

- Vercel has serverless function timeout limits (10s for Hobby, 60s for Pro)
- If timetable generation takes longer, consider:
  - Optimizing the algorithm
  - Upgrading to Pro plan
  - Using a dedicated backend service (Railway, Render, etc.)

## Support

For issues:

- Check Vercel documentation: https://vercel.com/docs
- Review deployment logs
- Test locally first with same environment variables
