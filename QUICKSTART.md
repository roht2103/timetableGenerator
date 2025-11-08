# 🚀 Quick Start Guide

## Prerequisites Check
```bash
node --version   # Should be v16+
npm --version    # Should be 8+
mongod --version # MongoDB should be installed
```

## Option 1: Automated Setup (Recommended)

Run the setup script:
```bash
chmod +x setup.sh
./setup.sh
```

## Option 2: Manual Setup

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/timetable-generator

# Seed sample data (optional but recommended)
npm run seed

# Start backend server
npm run dev
```

Backend will run on **http://localhost:8080**

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start frontend
npm start
```

Frontend will run on **http://localhost:3000**

## 🎯 First Time Usage

1. **Start MongoDB** (if not running):
   ```bash
   # On Linux/Mac
   sudo systemctl start mongod
   
   # Or using MongoDB service
   mongod
   ```

2. **Seed Sample Data** (optional):
   ```bash
   cd backend
   npm run seed
   ```

3. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

4. **Start Frontend** (new terminal):
   ```bash
   cd frontend
   npm start
   ```

5. **Access Application**:
   - Open browser: http://localhost:3000
   - You should see the Dashboard

## 🧪 Testing the Application

### Using Seeded Data:
If you ran `npm run seed`, you'll have:
- 5 Teachers
- 5 Classes (FY IT A/B, SY IT A/B, TY IT A)
- 6 Rooms (3 classrooms, 3 labs)
- 8 Subjects (theory, labs, electives)
- 1 Elective group

### Manual Testing:
1. Go to "Teachers" → Add a teacher
2. Go to "Subjects" → Add a subject
3. Go to "Classes" → Add a class
4. Go to "Rooms" → Add rooms/labs
5. Go to "Electives" → Create elective groups
6. Go to "Generate" → Click "Generate Timetable"
7. Go to "View" → Select a class to see timetable

## 📡 API Testing (Optional)

Use Postman or curl to test endpoints:

```bash
# Health check
curl http://localhost:8080/api/health

# Get all teachers
curl http://localhost:8080/api/teachers

# Create a teacher
curl -X POST http://localhost:8080/api/teachers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Test",
    "department": "CS",
    "maxHoursPerWeek": 20
  }'
```

## ⚠️ Troubleshooting

### MongoDB Connection Error
```
Error: Could not connect to MongoDB
```
**Solution**: Make sure MongoDB is running
```bash
sudo systemctl start mongod
```

### Port Already in Use
```
Error: Port 8080 is already in use
```
**Solution**: Change PORT in `backend/.env`

### React Not Starting
```
Error: Something is already running on port 3000
```
**Solution**: Kill the process or change port:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or set different port
PORT=3001 npm start
```

### Dependencies Installation Issues
```
npm ERR! code ERESOLVE
```
**Solution**: Try with legacy peer deps:
```bash
npm install --legacy-peer-deps
```

## 🎓 Next Steps

1. **Explore the UI**: Click through all the pages
2. **Add Your Data**: Input your institution's real data
3. **Implement Scheduler**: Complete the logic in:
   - `backend/src/services/scheduler/constraintSolver.js`
   - `backend/src/services/scheduler/labAllocator.js`
   - `backend/src/services/scheduler/electiveAllocator.js`
   - `backend/src/services/scheduler/conflictChecker.js`

## 📚 Documentation

- **README.md** - Complete project overview
- **PROJECT_STRUCTURE.md** - File structure reference
- **API Endpoints** - See README.md section

## 🆘 Getting Help

Check the console logs:
- Backend logs: Terminal running `npm run dev`
- Frontend logs: Browser DevTools Console (F12)

---

**Happy Coding! 🚀**
