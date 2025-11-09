import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ManageTeachers from './pages/ManageTeachers';
import ManageSubjects from './pages/ManageSubjects';
import ManageClasses from './pages/ManageClasses';
import ManageRooms from './pages/ManageRooms';
import ManageElectives from './pages/ManageElectives';
import GenerateTimetable from './pages/GenerateTimetable';
import ViewTimetable from './pages/ViewTimetable';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation */}
        <nav className="navbar">
          <div className="navbar-content">
            <Link to="/" className="navbar-logo">
              <div className="logo-badge">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{width: '24px', height: '24px'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="logo-text-wrapper">
                <h1>Timetable Generator</h1>
                <p>NEP 2020 Compliant</p>
              </div>
            </Link>
            <div className="navbar-links">
              <Link to="/" className="nav-link">Dashboard</Link>
              <Link to="/teachers" className="nav-link">Teachers</Link>
              <Link to="/subjects" className="nav-link">Subjects</Link>
              <Link to="/classes" className="nav-link">Classes</Link>
              <Link to="/rooms" className="nav-link">Rooms</Link>
              <Link to="/electives" className="nav-link">Electives</Link>
              <Link to="/generate" className="nav-link nav-link-generate">Generate</Link>
              <Link to="/view" className="nav-link">View</Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teachers" element={<ManageTeachers />} />
            <Route path="/subjects" element={<ManageSubjects />} />
            <Route path="/classes" element={<ManageClasses />} />
            <Route path="/rooms" element={<ManageRooms />} />
            <Route path="/electives" element={<ManageElectives />} />
            <Route path="/generate" element={<GenerateTimetable />} />
            <Route path="/view" element={<ViewTimetable />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
