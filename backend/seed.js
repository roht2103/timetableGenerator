const mongoose = require('mongoose');
require('dotenv').config();

const Teacher = require('./src/models/Teacher');
const Subject = require('./src/models/Subject');
const Class = require('./src/models/Class');
const Classroom = require('./src/models/Classroom');
const ElectiveGroup = require('./src/models/ElectiveGroup');

// Sample data for testing
const sampleTeachers = [
  { name: 'Dr. Sharma', department: 'Computer Science', maxHoursPerWeek: 20 },
  { name: 'Prof. Patel', department: 'Information Technology', maxHoursPerWeek: 18 },
  { name: 'Dr. Kumar', department: 'Computer Science', maxHoursPerWeek: 22 },
  { name: 'Prof. Singh', department: 'Electronics', maxHoursPerWeek: 20 },
  { name: 'Dr. Verma', department: 'Mathematics', maxHoursPerWeek: 16 }
];

const sampleClasses = [
  { name: 'IT', year: 'FY', division: 'A', strength: 60 },
  { name: 'IT', year: 'FY', division: 'B', strength: 58 },
  { name: 'IT', year: 'SY', division: 'A', strength: 55 },
  { name: 'IT', year: 'SY', division: 'B', strength: 52 },
  { name: 'IT', year: 'TY', division: 'A', strength: 50 }
];

const sampleRooms = [
  { name: 'Room 101', type: 'classroom', capacity: 60 },
  { name: 'Room 102', type: 'classroom', capacity: 60 },
  { name: 'Room 103', type: 'classroom', capacity: 70 },
  { name: 'Lab A', type: 'lab', capacity: 30 },
  { name: 'Lab B', type: 'lab', capacity: 30 },
  { name: 'Lab C', type: 'lab', capacity: 35 }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Teacher.deleteMany({});
    await Subject.deleteMany({});
    await Class.deleteMany({});
    await Classroom.deleteMany({});
    await ElectiveGroup.deleteMany({});

    // Seed Teachers
    console.log('👨‍🏫 Seeding teachers...');
    const teachers = await Teacher.insertMany(sampleTeachers);
    console.log(`✅ Created ${teachers.length} teachers`);

    // Seed Classes
    console.log('🎓 Seeding classes...');
    const classes = await Class.insertMany(sampleClasses);
    console.log(`✅ Created ${classes.length} classes`);

    // Seed Classrooms
    console.log('🏢 Seeding rooms...');
    const rooms = await Classroom.insertMany(sampleRooms);
    console.log(`✅ Created ${rooms.length} rooms`);

    // Seed Subjects
    console.log('📚 Seeding subjects...');
    const sampleSubjects = [
      { name: 'Data Structures', type: 'theory', creditHours: 4, teacherId: teachers[0]._id },
      { name: 'DBMS', type: 'theory', creditHours: 3, teacherId: teachers[1]._id },
      { name: 'Web Development', type: 'theory', creditHours: 3, teacherId: teachers[2]._id },
      { name: 'Data Structures Lab', type: 'lab', creditHours: 2, teacherId: teachers[0]._id },
      { name: 'DBMS Lab', type: 'lab', creditHours: 2, teacherId: teachers[1]._id },
      { name: 'Machine Learning', type: 'elective', creditHours: 3, teacherId: teachers[0]._id },
      { name: 'Cloud Computing', type: 'elective', creditHours: 3, teacherId: teachers[2]._id },
      { name: 'Mathematics', type: 'theory', creditHours: 4, teacherId: teachers[4]._id }
    ];
    const subjects = await Subject.insertMany(sampleSubjects);
    console.log(`✅ Created ${subjects.length} subjects`);

    // Seed Elective Groups
    console.log('🔀 Seeding elective groups...');
    const electiveSubjects = subjects.filter(s => s.type === 'elective');
    if (electiveSubjects.length >= 2) {
      const electiveGroup = await ElectiveGroup.create({
        groupName: 'TY IT Electives - Sem 5',
        classIds: [classes[4]._id],
        subjectIds: electiveSubjects.map(s => s._id),
        teacherIds: [teachers[0]._id, teachers[2]._id],
        roomIds: [rooms[0]._id, rooms[1]._id]
      });
      console.log(`✅ Created elective group: ${electiveGroup.groupName}`);
    }

    console.log('\n✨ Database seeded successfully!');
    console.log('\nSummary:');
    console.log(`- Teachers: ${teachers.length}`);
    console.log(`- Classes: ${classes.length}`);
    console.log(`- Rooms: ${rooms.length}`);
    console.log(`- Subjects: ${subjects.length}`);
    console.log('\nYou can now start the server and test the application!');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('👋 Database connection closed');
  }
}

// Run the seeder
seedDatabase();
