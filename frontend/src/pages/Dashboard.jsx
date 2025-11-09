import React, { useState, useEffect } from 'react';
import { classAPI, teacherAPI, subjectAPI, roomAPI } from '../utils/api';
import '../styles/pages.css';

function Dashboard() {
  const [stats, setStats] = useState({
    classes: 0,
    teachers: 0,
    subjects: 0,
    rooms: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [classRes, teacherRes, subjectRes, roomRes] = await Promise.all([
        classAPI.getAll(),
        teacherAPI.getAll(),
        subjectAPI.getAll(),
        roomAPI.getAll()
      ]);

      setStats({
        classes: classRes.data.data.length,
        teachers: teacherRes.data.data.length,
        subjects: subjectRes.data.data.length,
        rooms: roomRes.data.data.length
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, colorClass }) => (
    <div className={`stat-card ${colorClass}`}>
      <div className="stat-card-gradient-circle"></div>
      <div className="stat-card-content">
        <div className="stat-header">
          <div className="stat-info">
            <p className="stat-label">{title}</p>
            <p className="stat-value">{value}</p>
          </div>
          <div className={`stat-icon ${colorClass}`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Overview of your timetable system</p>
      </div>
      
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading statistics...</p>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="stats-grid">
            <StatCard 
              title="Total Classes" 
              value={stats.classes}
              colorClass="blue"
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
            />
            <StatCard 
              title="Total Teachers" 
              value={stats.teachers}
              colorClass="emerald"
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />
            <StatCard 
              title="Total Subjects" 
              value={stats.subjects}
              colorClass="violet"
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              }
            />
            <StatCard 
              title="Total Rooms" 
              value={stats.rooms}
              colorClass="amber"
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              }
            />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-section">
            <h2 className="section-title">Quick Actions</h2>
            <div className="actions-grid">
              <a href="/teachers" className="action-card blue">
                <div className="action-card-gradient"></div>
                <div className="action-card-content">
                  <div className="action-icon">👨‍🏫</div>
                  <h3 className="action-title">Manage Teachers</h3>
                  <p className="action-description">Add, edit, or remove teachers and set their availability</p>
                </div>
              </a>
              <a href="/subjects" className="action-card emerald">
                <div className="action-card-gradient"></div>
                <div className="action-card-content">
                  <div className="action-icon">📚</div>
                  <h3 className="action-title">Manage Subjects</h3>
                  <p className="action-description">Configure subjects with credit hours and assign teachers</p>
                </div>
              </a>
              <a href="/classes" className="action-card violet">
                <div className="action-card-gradient"></div>
                <div className="action-card-content">
                  <div className="action-icon">🏛️</div>
                  <h3 className="action-title">Manage Classes</h3>
                  <p className="action-description">Set up class divisions and student strength</p>
                </div>
              </a>
              <a href="/generate" className="action-card amber">
                <div className="action-card-gradient"></div>
                <div className="action-card-content">
                  <div className="action-icon">⚡</div>
                  <h3 className="action-title">Generate Timetable</h3>
                  <p className="action-description">Create optimized conflict-free timetables instantly</p>
                </div>
              </a>
            </div>
          </div>

          {/* About Section */}
          <div className="about-section">
            <h2 className="about-title">About NEP Timetable Generator</h2>
            <ul className="features-list">
              <li className="feature-item">
                <span className="feature-checkmark">✓</span>
                <span>Automatic conflict-free timetable generation</span>
              </li>
              <li className="feature-item">
                <span className="feature-checkmark">✓</span>
                <span>Teacher availability management</span>
              </li>
              <li className="feature-item">
                <span className="feature-checkmark">✓</span>
                <span>Room capacity and resource allocation</span>
              </li>
              <li className="feature-item">
                <span className="feature-checkmark">✓</span>
                <span>Elective batch scheduling support</span>
              </li>
              <li className="feature-item">
                <span className="feature-checkmark">✓</span>
                <span>NEP 2020 compliance</span>
              </li>
              <li className="feature-item">
                <span className="feature-checkmark">✓</span>
                <span>PDF and Excel export capabilities</span>
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
