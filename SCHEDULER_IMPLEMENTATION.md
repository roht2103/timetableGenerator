# Timetable Scheduler Implementation Guide

## Overview
This document explains the complete implementation of the constraint-based timetable generation algorithm in the NEP-Based AI Timetable Generator.

## Architecture

### Main Components

1. **constraintSolver.js** - Main orchestrator and backtracking algorithm
2. **labAllocator.js** - Handles lab sessions requiring continuous time slots
3. **electiveAllocator.js** - Manages parallel elective allocations
4. **conflictChecker.js** - Validates schedules and detects conflicts

## Algorithm Flow

### Phase 1: Initialization
```
1. Fetch all classes, subjects, teachers, and classrooms from database
2. Initialize global schedule structure:
   - classes: { classId -> { day -> { slot -> allocation } } }
   - teachers: { teacherId -> { day -> { slot -> allocation } } }
   - rooms: { roomId -> { day -> { slot -> allocation } } }
```

### Phase 2: Lab Allocation (Priority 1)
Labs get first priority because they require **continuous time slots** (typically 2 hours).

**Algorithm:**
```
For each lab subject:
  1. Find class associated with the lab
  2. For each day:
     - Search for continuous available slots
     - Check class, teacher, and lab room availability
     - Ensure lab room capacity >= class strength
  3. If continuous slots found:
     - Allocate all slots to the lab
     - Update class, teacher, and room schedules
  4. If no slots available, log warning
```

**Key Functions:**
- `allocateLabs()` - Main allocation function
- `findContinuousSlots()` - Searches for N continuous free slots
- `canAllocateLab()` - Validates lab allocation constraints

### Phase 3: Elective Allocation (Priority 2)
Electives require **parallel scheduling** - multiple electives for the same class run simultaneously in different rooms.

**Algorithm:**
```
For each elective group:
  1. For each day and slot:
     - Check if ALL teachers are available
     - Check if ALL required rooms are available
     - Check if ALL classes in group are free
  2. If slot is valid for entire group:
     - Allocate each elective to a different room
     - Update schedules for all classes, teachers, and rooms
  3. If allocation fails, log warning
```

**Key Functions:**
- `allocateElectives()` - Main allocation function
- `canAllocateElectiveGroup()` - Checks if entire group can be scheduled
- `allocateGroupToSlot()` - Performs parallel allocation
- `findCommonSlot()` - Finds suitable time for all group members

### Phase 4: Theory Subject Allocation (Priority 3)
Core theory subjects are allocated using **backtracking algorithm** with constraint satisfaction.

**Algorithm:**
```
For each class:
  1. Get all theory subjects for the class
  2. Create allocation requirements:
     - subject: Subject object
     - hoursNeeded: creditHours from subject
     - hoursAllocated: 0 (initially)
  
  3. Call backtrackAllocate():
     Recursive backtracking function:
     
     BASE CASE:
       If all subjects have hoursAllocated >= hoursNeeded:
         return true (success)
     
     RECURSIVE CASE:
       a. Find next subject needing hours
       b. For each day and slot:
          - Check canAllocate() constraints:
            * Class must be free
            * Teacher must be available
            * Teacher availability preferences honored
            * No teacher conflicts
          - Find available classroom:
            * Room capacity >= class strength
            * Room type matches subject type
            * Room is not occupied
          - If valid:
            * Allocate slot (update all schedules)
            * Increment hoursAllocated
            * Recursively try to allocate remaining
            * If recursive call succeeds: return true
            * Else: BACKTRACK (undo allocation)
       
       c. If no valid allocation found:
          - Accept partial allocation if some hours allocated
          - Return false otherwise
```

**Key Functions:**
- `backtrackAllocate()` - Recursive backtracking algorithm
- `canAllocate()` - Validates if subject can be placed in slot
- `findAvailableRoom()` - Finds suitable classroom
- `allocateSlot()` - Updates all relevant schedules
- `deallocateSlot()` - Removes allocation (for backtracking)

### Phase 5: Conflict Detection
Validates the generated schedule for any constraint violations.

**Checks:**
1. **Teacher Conflicts** - Same teacher, same time, different classes
2. **Room Conflicts** - Same room, same time, different classes  
3. **Class Conflicts** - Same class, multiple subjects at same time
4. **Credit Hours** - Each subject has required hours allocated

**Key Functions:**
- `checkConflict()` - Main validation function
- `checkTeacherConflicts()` - Detects teacher double-booking
- `checkRoomConflicts()` - Detects room double-booking
- `checkClassConflicts()` - Detects class scheduling issues
- `validateCreditHours()` - Ensures credit requirements met

### Phase 6: Save to Database
Convert the global schedule structure to MongoDB Timetable documents.

**Process:**
```
For each class:
  1. Build weekSchedule object with all days
  2. For each day:
     - Create array of slot allocations
     - Include both occupied and empty slots
  3. Delete existing timetable for class
  4. Create and save new Timetable document
```

## Constraint Handling

### Hard Constraints (Must be satisfied)
✓ **Teacher Availability** - Teachers only scheduled when available  
✓ **Room Capacity** - Room capacity must accommodate class strength  
✓ **No Conflicts** - No teacher/room/class double-booking  
✓ **Lab Continuity** - Labs get continuous time slots  
✓ **Elective Parallelism** - Electives run simultaneously

### Soft Constraints (Preferred, may be relaxed)
⚠ **Credit Hours** - Attempts to allocate all required hours  
⚠ **Distribution** - Tries to spread subjects across week  
⚠ **Teacher Workload** - Respects maxHoursPerWeek when possible

### Backtracking Mechanism
When a conflict is detected during allocation:
1. **Undo** the problematic allocation
2. **Try** alternative slot/room
3. **Continue** search with different configuration
4. **Accept** partial solution if complete solution impossible

## Data Structures

### Allocation Object
```javascript
{
  subject: ObjectId,  // Reference to Subject
  teacher: ObjectId,  // Reference to Teacher
  room: ObjectId,     // Reference to Classroom
  slot: String        // Time slot (e.g., "9:00-10:00")
}
```

### Global Schedule Structure
```javascript
{
  classes: {
    [classId]: {
      [day]: {
        [slot]: allocation | null
      }
    }
  },
  teachers: {
    [teacherId]: {
      [day]: {
        [slot]: { class, subject, room }
      }
    }
  },
  rooms: {
    [roomId]: {
      [day]: {
        [slot]: { class, subject, teacher }
      }
    }
  }
}
```

## Configuration

### Time Slots (Configurable)
```javascript
const timeSlots = [
  '9:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-1:00',
  '1:00-2:00',
  '2:00-3:00',
  '3:00-4:00'
];
```

### Working Days (Configurable)
```javascript
const workingDays = [
  'Monday', 
  'Tuesday', 
  'Wednesday', 
  'Thursday', 
  'Friday', 
  'Saturday'
];
```

## Usage Example

### Trigger Timetable Generation
```javascript
// In timetableController.js
const { generateTimetable } = require('../services/scheduler/constraintSolver');

exports.generateTimetable = async (req, res) => {
  try {
    const timetables = await generateTimetable();
    res.status(200).json({
      success: true,
      message: 'Timetables generated successfully',
      data: timetables
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to generate timetables',
      error: error.message
    });
  }
};
```

### API Endpoint
```
POST /api/timetables/generate
```

## Performance Considerations

### Time Complexity
- **Worst Case**: O(C × S × D × T × R) where:
  - C = number of classes
  - S = number of subjects per class
  - D = number of days
  - T = number of time slots per day
  - R = number of rooms
- **Optimization**: Priority-based allocation reduces search space
  - Labs allocated first (fewer options due to continuity)
  - Electives allocated second (grouped allocation)
  - Theory subjects last (most flexible)

### Space Complexity
- O(C × D × T) for global schedule storage
- O(T) for teacher schedules (per teacher)
- O(R) for room schedules (per room)

### Optimization Strategies
1. **Early Termination** - Accept partial solutions when necessary
2. **Constraint Ordering** - Most constrained first (labs → electives → theory)
3. **Pruning** - Skip invalid branches early in backtracking
4. **Heuristics** - Prefer spreading subjects across days

## Testing the Implementation

### Test with Sample Data
1. Add teachers with availability preferences
2. Create subjects (theory, lab, elective types)
3. Define classes with appropriate strength
4. Add classrooms and labs with capacities
5. Create elective groups if needed
6. Call generate endpoint

### Expected Output
```javascript
{
  "success": true,
  "message": "Timetables generated successfully",
  "data": [
    {
      "_id": "...",
      "classId": "...",
      "weekSchedule": {
        "Monday": [
          { 
            "slot": "9:00-10:00",
            "subject": "...",
            "teacher": "...",
            "room": "..."
          },
          // ... more slots
        ],
        // ... more days
      },
      "generatedAt": "2024-11-08T..."
    }
  ]
}
```

## Future Enhancements

### Possible Improvements
1. **Genetic Algorithm** - For better optimization
2. **Machine Learning** - Learn from past schedules
3. **Preference Weights** - Teacher/student preferences
4. **Break Time Management** - Automatic lunch/break insertion
5. **Multi-objective Optimization** - Balance multiple goals
6. **Parallel Processing** - Speed up for large institutions
7. **Dynamic Constraints** - Real-time constraint updates

### Advanced Features
- **Swap Optimization** - Post-generation improvements
- **Load Balancing** - Even distribution of teacher workload
- **Room Utilization** - Maximize room usage efficiency
- **Student Preferences** - Consider elective choices
- **Historical Analysis** - Track constraint violation patterns

## Troubleshooting

### Common Issues

**Problem: "Could not allocate lab"**
- **Cause**: No continuous slots available
- **Solution**: Reduce lab subjects or add more lab rooms

**Problem: "Could not allocate elective group"**
- **Cause**: Not enough parallel rooms
- **Solution**: Increase available rooms or reduce elective options

**Problem: "Partial allocation for subject X"**
- **Cause**: Teacher unavailable or schedule too tight
- **Solution**: Adjust teacher availability or reduce credit hours

**Problem: "Teacher conflicts detected"**
- **Cause**: Bug in allocation logic
- **Solution**: Check allocation and deallocation functions

## Conclusion

This implementation provides a robust, constraint-based timetable generation system using:
- **Backtracking** for flexible subject allocation
- **Priority-based** scheduling for complex requirements
- **Conflict detection** for validation
- **Modular design** for maintainability

The system handles the complexities of NEP-based timetabling while remaining flexible enough for various institutional requirements.
