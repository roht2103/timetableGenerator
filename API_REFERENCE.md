# 📡 API Endpoints Reference

Base URL: `http://localhost:8080/api`

---

## 🏥 Health Check

### Check Server Status
```http
GET /api/health
```

**Response**:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-11-08T..."
}
```

---

## 👨‍🏫 Teachers API

### Get All Teachers
```http
GET /api/teachers
```

### Get Single Teacher
```http
GET /api/teachers/:id
```

### Create Teacher
```http
POST /api/teachers
Content-Type: application/json

{
  "name": "Dr. Sharma",
  "department": "Computer Science",
  "maxHoursPerWeek": 20,
  "availability": {
    "Monday": ["9-10", "10-11", "11-12"],
    "Tuesday": ["9-10", "10-11"],
    "Wednesday": [],
    "Thursday": ["9-10", "10-11", "11-12", "12-1"],
    "Friday": ["9-10"],
    "Saturday": []
  }
}
```

### Update Teacher
```http
PUT /api/teachers/:id
Content-Type: application/json

{
  "name": "Dr. Updated Name",
  "maxHoursPerWeek": 22
}
```

### Delete Teacher
```http
DELETE /api/teachers/:id
```

---

## 📚 Subjects API

### Get All Subjects
```http
GET /api/subjects
```

### Get Single Subject
```http
GET /api/subjects/:id
```

### Create Subject
```http
POST /api/subjects
Content-Type: application/json

{
  "name": "Data Structures",
  "type": "theory",
  "creditHours": 4,
  "teacherId": "507f1f77bcf86cd799439011"
}
```
**type**: `"theory"` | `"lab"` | `"elective"`

### Update Subject
```http
PUT /api/subjects/:id
Content-Type: application/json

{
  "creditHours": 5
}
```

### Delete Subject
```http
DELETE /api/subjects/:id
```

---

## 🎓 Classes API

### Get All Classes
```http
GET /api/classes
```

### Get Single Class
```http
GET /api/classes/:id
```

### Create Class
```http
POST /api/classes
Content-Type: application/json

{
  "name": "IT",
  "year": "SY",
  "division": "A",
  "strength": 60
}
```
**year**: `"FY"` | `"SY"` | `"TY"` | `"Final Year"`

### Update Class
```http
PUT /api/classes/:id
Content-Type: application/json

{
  "strength": 65
}
```

### Delete Class
```http
DELETE /api/classes/:id
```

---

## 🏢 Rooms API

### Get All Rooms
```http
GET /api/rooms
```

### Get Single Room
```http
GET /api/rooms/:id
```

### Create Room
```http
POST /api/rooms
Content-Type: application/json

{
  "name": "Lab A",
  "type": "lab",
  "capacity": 30
}
```
**type**: `"classroom"` | `"lab"`

### Update Room
```http
PUT /api/rooms/:id
Content-Type: application/json

{
  "capacity": 35
}
```

### Delete Room
```http
DELETE /api/rooms/:id
```

---

## 🔀 Electives API

### Get All Elective Groups
```http
GET /api/electives
```

### Get Single Elective Group
```http
GET /api/electives/:id
```

### Create Elective Group
```http
POST /api/electives
Content-Type: application/json

{
  "groupName": "TY IT Electives - Sem 5",
  "classIds": ["507f1f77bcf86cd799439011"],
  "subjectIds": ["507f1f77bcf86cd799439012", "507f1f77bcf86cd799439013"],
  "teacherIds": ["507f1f77bcf86cd799439014", "507f1f77bcf86cd799439015"],
  "roomIds": ["507f1f77bcf86cd799439016", "507f1f77bcf86cd799439017"]
}
```

### Update Elective Group
```http
PUT /api/electives/:id
Content-Type: application/json

{
  "groupName": "Updated Group Name"
}
```

### Delete Elective Group
```http
DELETE /api/electives/:id
```

---

## 📅 Timetable API

### Generate Timetable
```http
POST /api/timetable/generate
```

**Response**:
```json
{
  "success": true,
  "message": "Timetable generated successfully",
  "data": [
    {
      "_id": "...",
      "classId": "...",
      "weekSchedule": { ... },
      "generatedAt": "2025-11-08T..."
    }
  ]
}
```

### Get All Timetables
```http
GET /api/timetable
```

### Get Timetable by Class
```http
GET /api/timetable/class/:classId
```

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "classId": {
      "_id": "...",
      "name": "IT",
      "year": "SY",
      "division": "A"
    },
    "weekSchedule": {
      "Monday": [
        {
          "slot": "9-10",
          "subject": {
            "_id": "...",
            "name": "Data Structures",
            "type": "theory"
          },
          "room": {
            "_id": "...",
            "name": "Room 101",
            "type": "classroom"
          },
          "teacher": {
            "_id": "...",
            "name": "Dr. Sharma"
          }
        }
      ],
      "Tuesday": [...],
      ...
    },
    "generatedAt": "2025-11-08T..."
  }
}
```

### Delete Timetable
```http
DELETE /api/timetable/:id
```

---

## 📋 Common Response Formats

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

---

## 🧪 Testing with cURL

### Create a Teacher
```bash
curl -X POST http://localhost:8080/api/teachers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Test",
    "department": "CS",
    "maxHoursPerWeek": 20
  }'
```

### Get All Teachers
```bash
curl http://localhost:8080/api/teachers
```

### Create a Class
```bash
curl -X POST http://localhost:8080/api/classes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "IT",
    "year": "FY",
    "division": "A",
    "strength": 60
  }'
```

### Generate Timetable
```bash
curl -X POST http://localhost:8080/api/timetable/generate
```

---

## 🔌 Postman Collection

Import this JSON into Postman:

```json
{
  "info": {
    "name": "NEP Timetable Generator API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:8080/api/health"
      }
    },
    {
      "name": "Get All Teachers",
      "request": {
        "method": "GET",
        "url": "http://localhost:8080/api/teachers"
      }
    },
    {
      "name": "Create Teacher",
      "request": {
        "method": "POST",
        "url": "http://localhost:8080/api/teachers",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Dr. Test\",\"department\":\"CS\",\"maxHoursPerWeek\":20}"
        }
      }
    }
  ]
}
```

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (Validation Error) |
| 404 | Not Found |
| 500 | Server Error |

---

## 🔒 Authentication (Future)

Currently, all endpoints are open. To add authentication:

```javascript
// Example protected route
app.use('/api/*', authenticateToken);
```

---

**Base URL**: `http://localhost:8080/api`  
**Default Port**: 8080 (configurable in .env)  
**Content-Type**: `application/json`
