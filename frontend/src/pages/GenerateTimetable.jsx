import React, { useState } from 'react';
import { timetableAPI } from '../utils/api';
import '../styles/pages.css';

function GenerateTimetable() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await timetableAPI.generate();
      setResult(response.data);
      console.log(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error generating timetable:', err);
      setError(err.response?.data?.message || 'Failed to generate timetable');
      setLoading(false);
    }
  };

  return (
    <div className="generate-container">
      <div className="generate-header">
        <h1 className="generate-header-title">Generate Timetable</h1>
        <p className="generate-header-subtitle">Create optimized timetables for all classes</p>
      </div>

      <div className="generate-card">
        <div className="generate-card-inner">
          <div className="generate-intro">
            <div className="generate-icon-wrapper">
              <svg className="generate-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="generate-intro-title">Automated Timetable Generation</h2>
            <p className="generate-intro-subtitle">
              Generate conflict-free timetables for all classes with intelligent scheduling
            </p>
          </div>

          <div className="features-card">
            <h3 className="features-card-title">
              <svg className="features-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              System will automatically allocate:
            </h3>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-check">
                  <svg className="feature-check-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="feature-content">
                  <p className="feature-title">Lab Sessions</p>
                  <p className="feature-desc">Continuous 2-3 hour blocks</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg className="feature-check-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="feature-content">
                  <p className="feature-title">Elective Subjects</p>
                  <p className="feature-desc">Parallel allocation across rooms</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg className="feature-check-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="feature-content">
                  <p className="feature-title">Core Theory</p>
                  <p className="feature-desc">Optimized distribution</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg className="feature-check-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="feature-content">
                  <p className="feature-title">Conflict Resolution</p>
                  <p className="feature-desc">Teacher, room & class validation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="alert alert-warning">
            <div className="alert-icon-wrapper">
              <svg className="alert-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="alert-content">
              <h3 className="alert-title">Prerequisites Check</h3>
              <p className="alert-message">
                Ensure you have added all classes, teachers, subjects, rooms, and elective groups before generating.
              </p>
            </div>
          </div>

          <div className="generate-button-wrapper">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`generate-button ${loading ? 'generate-button-loading' : ''}`}
            >
              {loading ? (
                <span className="generate-button-content">
                  <svg className="generate-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generating Timetables...</span>
                </span>
              ) : (
                <span className="generate-button-content">
                  <svg className="generate-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Timetable</span>
                </span>
              )}
            </button>
          </div>

          {error && (
            <div className="alert alert-error">
              <svg className="alert-icon-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="alert-content">
                <h3 className="alert-title">Generation Failed</h3>
                <p className="alert-message">{error}</p>
              </div>
            </div>
          )}

          {result && (
            <div className="alert alert-success">
              <svg className="alert-icon-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="alert-content-full">
                <h3 className="alert-title">Success!</h3>
                <p className="alert-message-success">
                  Timetable generated successfully for {result.data?.length || 0} classes.
                </p>
                <a 
                  href="/view" 
                  className="alert-link"
                >
                  View Timetables
                  <svg className="alert-link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="process-section">
        <h2 className="process-section-title">How It Works</h2>
        <div className="process-grid">
          {[
            { 
              step: '01', 
              title: 'Lab Allocation',
              desc: 'Prioritizes lab sessions requiring continuous time blocks',
              icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
            },
            { 
              step: '02', 
              title: 'Elective Scheduling',
              desc: 'Parallel allocation across multiple rooms',
              icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01'
            },
            { 
              step: '03', 
              title: 'Theory Distribution',
              desc: 'Optimal distribution of core subjects',
              icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
            },
            { 
              step: '04', 
              title: 'Validation',
              desc: 'Resolves conflicts using backtracking algorithm',
              icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
            }
          ].map((item, idx) => (
            <div key={idx} className="process-step">
              <div className="process-step-icon-container">
                <div className="process-step-icon-bg"></div>
                <div className="process-step-icon-wrapper">
                  <svg className="process-step-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <span className="process-step-badge">
                  {item.step}
                </span>
              </div>
              <h3 className="process-step-title">{item.title}</h3>
              <p className="process-step-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GenerateTimetable;
