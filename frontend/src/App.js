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

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Navigation */}
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 tracking-tight">Timetable Generator</h1>
                  <p className="text-xs text-gray-500">NEP 2020 Compliant</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Link to="/" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">Dashboard</Link>
                <Link to="/teachers" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">Teachers</Link>
                <Link to="/subjects" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">Subjects</Link>
                <Link to="/classes" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">Classes</Link>
                <Link to="/rooms" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">Rooms</Link>
                <Link to="/electives" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">Electives</Link>
                <div className="ml-2 pl-2 border-l border-gray-200">
                  <Link to="/generate" className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 px-5 py-2.5 rounded-lg transition-all duration-200 font-semibold text-sm shadow-sm">Generate</Link>
                </div>
                <Link to="/view" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm">View</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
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
