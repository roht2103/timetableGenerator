import React, { useState, useEffect } from 'react';
import { timetableAPI, classAPI } from '../utils/api';
import TimetableGrid from '../components/TimetableGrid';
import '../styles/pages.css';

function ViewTimetable() {
  const [timetables, setTimetables] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedTimetable, setSelectedTimetable] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [timetableRes, classRes] = await Promise.all([
        timetableAPI.getAll(),
        classAPI.getAll()
      ]);
      setTimetables(timetableRes.data.data);
      setClasses(classRes.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleClassSelect = async (classId) => {
    setSelectedClass(classId);
    if (classId) {
      try {
        const response = await timetableAPI.getByClass(classId);
        setSelectedTimetable(response.data.data);
      } catch (error) {
        console.error('Error fetching timetable:', error);
        setSelectedTimetable(null);
      }
    } else {
      setSelectedTimetable(null);
    }
  };

  return (
    <div className="view-container">
      <div className="view-content">
        <div className="view-header">
          <div className="view-header-icon-wrapper">
            <div className="view-header-icon-bg">
              <svg className="view-header-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="view-header-title">View Timetables</h1>
              <p className="view-header-subtitle">Browse and export generated class schedules</p>
            </div>
          </div>
        </div>

        <div className="view-selection-card">
          <div className="view-selection-decoration"></div>
          <div className="view-selection-content">
            <div className="view-selection-field">
              <label className="view-selection-label">
                <svg className="view-selection-label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Class Selection
              </label>
              <select
                value={selectedClass}
                onChange={(e) => handleClassSelect(e.target.value)}
                className="view-selection-select"
              >
                <option value="">Select a class</option>
                {classes.map(cls => (
                  <option key={cls._id} value={cls._id}>
                    {cls.year} {cls.name} - Division {cls.division}
                  </option>
                ))}
              </select>
            </div>

            <div className="view-export-buttons">
              <button className="export-btn export-btn-pdf">
                <svg className="export-btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export PDF
              </button>
              <button className="export-btn export-btn-excel">
                <svg className="export-btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export Excel
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="view-state-card">
            <div className="view-loading-icon">
              <div className="view-loading-spinner"></div>
            </div>
            <p className="view-state-text">Loading timetables...</p>
          </div>
        ) : !selectedClass ? (
          <div className="view-state-card view-state-card-info">
            <div className="view-state-decoration"></div>
            <div className="view-state-content">
              <div className="view-state-icon view-state-icon-blue">
                <svg className="view-state-icon-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="view-state-title">No Class Selected</h3>
              <p className="view-state-message">Please select a class from the dropdown above to view its timetable</p>
            </div>
          </div>
        ) : !selectedTimetable ? (
          <div className="view-state-card view-state-card-warning">
            <div className="view-state-decoration-warning"></div>
            <div className="view-state-content">
              <div className="view-state-icon view-state-icon-amber">
                <svg className="view-state-icon-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="view-state-title">No Timetable Found</h3>
              <p className="view-state-message">No timetable has been generated for this class yet</p>
              <a href="/generate" className="view-generate-link">
                <svg className="view-generate-link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generate Timetable
              </a>
            </div>
          </div>
        ) : (
          <TimetableGrid timetable={selectedTimetable} />
        )}

        {timetables.length > 0 && (
          <div className="timetable-list-card">
            <div className="timetable-list-header">
              <div className="timetable-list-header-bar"></div>
              <h2 className="timetable-list-title">All Generated Timetables</h2>
            </div>
            <div className="timetable-list-grid">
              {timetables.map((tt, idx) => {
                const colorClasses = [
                  'timetable-item-blue',
                  'timetable-item-emerald',
                  'timetable-item-violet',
                  'timetable-item-amber',
                  'timetable-item-rose',
                  'timetable-item-cyan',
                ];
                const colorClass = colorClasses[idx % colorClasses.length];
                
                return (
                  <div
                    key={tt._id}
                    className={`timetable-item ${colorClass}`}
                    onClick={() => handleClassSelect(tt.classId._id)}
                  >
                    <div className="timetable-item-arrow">
                      <svg className="timetable-item-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <h3 className="timetable-item-title">
                      {tt.classId?.year} {tt.classId?.name}
                    </h3>
                    <p className="timetable-item-division">Division {tt.classId?.division}</p>
                    <div className="timetable-item-date">
                      <svg className="timetable-item-date-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(tt.generatedAt).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewTimetable;
