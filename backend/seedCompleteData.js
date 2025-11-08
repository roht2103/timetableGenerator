/**
 * Comprehensive Data Seeder for NEP Timetable Generator
 * Creates realistic data for teachers, classes, subjects, rooms, and elective groups
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Teacher = require('./src/models/Teacher');
const Subject = require('./src/models/Subject');
const Class = require('./src/models/Class');
const Classroom = require('./src/models/Classroom');
const ElectiveGroup = require('./src/models/ElectiveGroup');

const timeSlots = [
  '9:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-1:00',
  '1:00-2:00',
  '2:00-3:00',
  '3:00-4:00'
];

const workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Teacher.deleteMany({});
    await Subject.deleteMany({});
    await Class.deleteMany({});
    await Classroom.deleteMany({});
    await ElectiveGroup.deleteMany({});
    console.log('✓ Cleared all existing data\n');

    // Create Teachers
    console.log('👨‍🏫 Creating Teachers...');
    const teachers = [];
    
    const teacherData = [
      { name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@college.edu', department: 'Mathematics', maxHoursPerWeek: 25 },
      { name: 'Prof. Priya Sharma', email: 'priya.sharma@college.edu', department: 'Physics', maxHoursPerWeek: 24 },
      { name: 'Dr. Amit Patel', email: 'amit.patel@college.edu', department: 'Computer Science', maxHoursPerWeek: 26 },
      { name: 'Prof. Sneha Desai', email: 'sneha.desai@college.edu', department: 'Chemistry', maxHoursPerWeek: 24 },
      { name: 'Dr. Vikram Singh', email: 'vikram.singh@college.edu', department: 'English', maxHoursPerWeek: 22 },
      { name: 'Prof. Meera Iyer', email: 'meera.iyer@college.edu', department: 'Computer Science', maxHoursPerWeek: 25 },
      { name: 'Dr. Arjun Reddy', email: 'arjun.reddy@college.edu', department: 'Mathematics', maxHoursPerWeek: 24 },
      { name: 'Prof. Kavita Nair', email: 'kavita.nair@college.edu', department: 'Physics', maxHoursPerWeek: 23 },
      { name: 'Dr. Rahul Verma', email: 'rahul.verma@college.edu', department: 'Chemistry', maxHoursPerWeek: 24 },
      { name: 'Prof. Anjali Gupta', email: 'anjali.gupta@college.edu', department: 'Psychology', maxHoursPerWeek: 20 },
      { name: 'Dr. Suresh Rao', email: 'suresh.rao@college.edu', department: 'Economics', maxHoursPerWeek: 22 },
      { name: 'Prof. Deepa Menon', email: 'deepa.menon@college.edu', department: 'Environmental Science', maxHoursPerWeek: 21 },
      { name: 'Dr. Karthik Krishnan', email: 'karthik.krishnan@college.edu', department: 'Computer Science', maxHoursPerWeek: 26 },
      { name: 'Prof. Nisha Joshi', email: 'nisha.joshi@college.edu', department: 'Biology', maxHoursPerWeek: 23 },
    ];

    for (const td of teacherData) {
      const availability = {};
      workingDays.forEach(day => {
        availability[day] = [...timeSlots]; // Available all slots
      });
      
      const teacher = await Teacher.create({
        ...td,
        availability
      });
      teachers.push(teacher);
      console.log(`  ✓ Created: ${teacher.name} (${teacher.department})`);
    }

    // Create Classrooms
    console.log('\n🏢 Creating Classrooms...');
    const classrooms = [];
    
    const roomData = [
      { name: 'Room 101', type: 'classroom', capacity: 60 },
      { name: 'Room 102', type: 'classroom', capacity: 60 },
      { name: 'Room 103', type: 'classroom', capacity: 70 },
      { name: 'Room 104', type: 'classroom', capacity: 70 },
      { name: 'Room 201', type: 'classroom', capacity: 65 },
      { name: 'Room 202', type: 'classroom', capacity: 65 },
      { name: 'Room 203', type: 'classroom', capacity: 60 },
      { name: 'Lab 301 - CS Lab', type: 'lab', capacity: 70 },
      { name: 'Lab 302 - Physics Lab', type: 'lab', capacity: 70 },
      { name: 'Lab 303 - Chemistry Lab', type: 'lab', capacity: 70 },
      { name: 'Lab 304 - Biology Lab', type: 'lab', capacity: 70 },
    ];

    for (const rd of roomData) {
      const room = await Classroom.create(rd);
      classrooms.push(room);
      console.log(`  ✓ Created: ${room.name} (${room.type}, capacity: ${room.capacity})`);
    }

    // Create Classes
    console.log('\n📚 Creating Classes...');
    const classes = [];
    
    const classData = [
      { year: 'FY', name: 'B.Sc Computer Science', division: 'A', strength: 55 },
      { year: 'FY', name: 'B.Sc Computer Science', division: 'B', strength: 60 },
      { year: 'SY', name: 'B.Sc Computer Science', division: 'A', strength: 50 },
      { year: 'TY', name: 'B.Sc Computer Science', division: 'A', strength: 45 },
    ];

    for (const cd of classData) {
      const cls = await Class.create(cd);
      classes.push(cls);
      console.log(`  ✓ Created: ${cls.year} ${cls.name} - Division ${cls.division}`);
    }

    // Create Subjects
    console.log('\n📖 Creating Subjects...');
    const subjects = [];
    
    // Helper function to find teacher by department
    const findTeacher = (dept) => teachers.find(t => t.department === dept);
    
    // FY Division A Subjects
    const fyASubjects = [
      { name: 'Mathematics I', type: 'theory', creditHours: 4, classId: classes[0]._id, teacherId: findTeacher('Mathematics')._id },
      { name: 'Physics I', type: 'theory', creditHours: 3, classId: classes[0]._id, teacherId: findTeacher('Physics')._id },
      { name: 'Chemistry I', type: 'theory', creditHours: 3, classId: classes[0]._id, teacherId: findTeacher('Chemistry')._id },
      { name: 'Programming in C', type: 'theory', creditHours: 4, classId: classes[0]._id, teacherId: findTeacher('Computer Science')._id },
      { name: 'English Communication', type: 'theory', creditHours: 2, classId: classes[0]._id, teacherId: findTeacher('English')._id },
      { name: 'Physics Lab', type: 'lab', creditHours: 2, classId: classes[0]._id, teacherId: findTeacher('Physics')._id },
      { name: 'Chemistry Lab', type: 'lab', creditHours: 2, classId: classes[0]._id, teacherId: findTeacher('Chemistry')._id },
      { name: 'C Programming Lab', type: 'lab', creditHours: 2, classId: classes[0]._id, teacherId: findTeacher('Computer Science')._id },
    ];

    // FY Division B Subjects
    const fyBSubjects = [
      { name: 'Mathematics I', type: 'theory', creditHours: 4, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Dr. Arjun Reddy')._id },
      { name: 'Physics I', type: 'theory', creditHours: 3, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Prof. Kavita Nair')._id },
      { name: 'Chemistry I', type: 'theory', creditHours: 3, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Dr. Rahul Verma')._id },
      { name: 'Programming in C', type: 'theory', creditHours: 4, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Prof. Meera Iyer')._id },
      { name: 'English Communication', type: 'theory', creditHours: 2, classId: classes[1]._id, teacherId: findTeacher('English')._id },
      { name: 'Physics Lab', type: 'lab', creditHours: 2, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Prof. Kavita Nair')._id },
      { name: 'Chemistry Lab', type: 'lab', creditHours: 2, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Dr. Rahul Verma')._id },
      { name: 'C Programming Lab', type: 'lab', creditHours: 2, classId: classes[1]._id, teacherId: teachers.find(t => t.name === 'Prof. Meera Iyer')._id },
    ];

    // SY Division A Subjects
    const syASubjects = [
      { name: 'Data Structures', type: 'theory', creditHours: 4, classId: classes[2]._id, teacherId: teachers.find(t => t.name === 'Dr. Karthik Krishnan')._id },
      { name: 'Database Management Systems', type: 'theory', creditHours: 4, classId: classes[2]._id, teacherId: findTeacher('Computer Science')._id },
      { name: 'Operating Systems', type: 'theory', creditHours: 3, classId: classes[2]._id, teacherId: teachers.find(t => t.name === 'Prof. Meera Iyer')._id },
      { name: 'Mathematics II', type: 'theory', creditHours: 3, classId: classes[2]._id, teacherId: findTeacher('Mathematics')._id },
      { name: 'Data Structures Lab', type: 'lab', creditHours: 2, classId: classes[2]._id, teacherId: teachers.find(t => t.name === 'Dr. Karthik Krishnan')._id },
      { name: 'DBMS Lab', type: 'lab', creditHours: 2, classId: classes[2]._id, teacherId: findTeacher('Computer Science')._id },
    ];

    // TY Division A Subjects
    const tyASubjects = [
      { name: 'Software Engineering', type: 'theory', creditHours: 4, classId: classes[3]._id, teacherId: findTeacher('Computer Science')._id },
      { name: 'Computer Networks', type: 'theory', creditHours: 4, classId: classes[3]._id, teacherId: teachers.find(t => t.name === 'Dr. Karthik Krishnan')._id },
      { name: 'Web Technologies', type: 'theory', creditHours: 3, classId: classes[3]._id, teacherId: teachers.find(t => t.name === 'Prof. Meera Iyer')._id },
      { name: 'Project Work', type: 'lab', creditHours: 3, classId: classes[3]._id, teacherId: findTeacher('Computer Science')._id },
      { name: 'Networks Lab', type: 'lab', creditHours: 2, classId: classes[3]._id, teacherId: teachers.find(t => t.name === 'Dr. Karthik Krishnan')._id },
    ];

    // Create elective subjects for FY
    const electiveSubjects = [
      { name: 'Psychology Basics', type: 'elective', creditHours: 2, teacherId: findTeacher('Psychology')._id },
      { name: 'Economics Fundamentals', type: 'elective', creditHours: 2, teacherId: findTeacher('Economics')._id },
      { name: 'Environmental Science', type: 'elective', creditHours: 2, teacherId: findTeacher('Environmental Science')._id },
      { name: 'Introduction to Biology', type: 'elective', creditHours: 2, teacherId: findTeacher('Biology')._id },
    ];

    const allSubjects = [
      ...fyASubjects,
      ...fyBSubjects,
      ...syASubjects,
      ...tyASubjects,
      ...electiveSubjects
    ];

    for (const sd of allSubjects) {
      const subject = await Subject.create(sd);
      subjects.push(subject);
      console.log(`  ✓ Created: ${subject.name} (${subject.type})`);
    }

    // Create Elective Groups
    console.log('\n🎯 Creating Elective Groups...');
    
    // Elective Group 1 for FY Division A
    const electiveGroup1 = await ElectiveGroup.create({
      groupName: 'FY Div A - Elective Group 1',
      classIds: [classes[0]._id], // FY-A
      subjectIds: [
        subjects.find(s => s.name === 'Psychology Basics')._id,
        subjects.find(s => s.name === 'Economics Fundamentals')._id,
        subjects.find(s => s.name === 'Environmental Science')._id,
      ],
      teacherIds: [
        findTeacher('Psychology')._id,
        findTeacher('Economics')._id,
        findTeacher('Environmental Science')._id,
      ],
      roomIds: [
        classrooms.find(r => r.name === 'Room 201')._id,
        classrooms.find(r => r.name === 'Room 202')._id,
        classrooms.find(r => r.name === 'Room 203')._id,
      ]
    });
    console.log(`  ✓ Created: ${electiveGroup1.groupName} (3 electives)`);

    // Elective Group 2 for FY Division B
    const electiveGroup2 = await ElectiveGroup.create({
      groupName: 'FY Div B - Elective Group 1',
      classIds: [classes[1]._id], // FY-B
      subjectIds: [
        subjects.find(s => s.name === 'Psychology Basics')._id,
        subjects.find(s => s.name === 'Introduction to Biology')._id,
      ],
      teacherIds: [
        findTeacher('Psychology')._id,
        findTeacher('Biology')._id,
      ],
      roomIds: [
        classrooms.find(r => r.name === 'Room 101')._id,
        classrooms.find(r => r.name === 'Room 102')._id,
      ]
    });
    console.log(`  ✓ Created: ${electiveGroup2.groupName} (2 electives)`);

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('📊 DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(60));
    console.log(`✓ Teachers created: ${teachers.length}`);
    console.log(`✓ Classrooms created: ${classrooms.length}`);
    console.log(`✓ Classes created: ${classes.length}`);
    console.log(`✓ Subjects created: ${subjects.length}`);
    console.log(`  - Theory: ${subjects.filter(s => s.type === 'theory').length}`);
    console.log(`  - Lab: ${subjects.filter(s => s.type === 'lab').length}`);
    console.log(`  - Elective: ${subjects.filter(s => s.type === 'elective').length}`);
    console.log(`✓ Elective Groups created: 2`);
    console.log('='.repeat(60));
    console.log('\n💡 You can now generate timetables using the /api/timetables/generate endpoint');
    console.log('   or use the frontend at http://localhost:3000/generate\n');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
