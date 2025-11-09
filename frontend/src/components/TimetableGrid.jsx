import React from 'react';
import '../styles/components.css';

function TimetableGrid({ timetable }) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  // Get all unique time slots from the timetable
  const getTimeSlots = () => {
    const slots = new Set();
    days.forEach(day => {
      if (timetable.weekSchedule[day]) {
        timetable.weekSchedule[day].forEach(entry => {
          // Only include slots that have actual subjects (not null or N/A)
          if (entry.subject && entry.subject.name && entry.subject.name !== 'N/A') {
            slots.add(entry.slot);
          }
        });
      }
    });
    
    // Define the correct order of time slots
    const slotOrder = [
      '9:00-10:00',
      '10:00-11:00',
      '11:00-12:00',
      '12:00-1:00',
      '1:00-2:00',
      '2:00-3:00',
      '3:00-4:00'
    ];
    
    // Sort by the predefined order
    return Array.from(slots).sort((a, b) => {
      const indexA = slotOrder.indexOf(a);
      const indexB = slotOrder.indexOf(b);
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    });
  };

  const timeSlots = getTimeSlots();

  // Get entry for a specific day and slot
  const getEntry = (day, slot) => {
    if (!timetable.weekSchedule[day]) return null;
    return timetable.weekSchedule[day].find(entry => entry.slot === slot);
  };

  return (
    <div className="timetable-grid-container">
      <div className="timetable-header">
        <div className="timetable-header-content">
          <div className="timetable-header-icon">
            <svg className="timetable-header-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="timetable-header-title">
            {timetable.classId?.year} {timetable.classId?.name} - Division {timetable.classId?.division}
          </h2>
        </div>
        <p className="timetable-header-date">
          <svg className="timetable-header-date-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Generated: {new Date(timetable.generatedAt).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>

      <div className="timetable-scroll-wrapper">
        <table className="timetable-table">
          <thead>
            <tr className="timetable-tr-header">
              <th className="timetable-th-time">
                <div className="timetable-th-time-content">
                  <svg className="timetable-th-time-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Time
                </div>
              </th>
              {days.map((day, idx) => {
                const dayClasses = [
                  'timetable-th-day-blue',
                  'timetable-th-day-indigo',
                  'timetable-th-day-violet',
                  'timetable-th-day-purple',
                  'timetable-th-day-fuchsia',
                  'timetable-th-day-pink'
                ];
                return (
                  <th key={day} className={`timetable-th-day ${dayClasses[idx]}`}>
                    {day}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="timetable-tbody">
            {timeSlots.length === 0 ? (
              <tr>
                <td colSpan={days.length + 1} className="timetable-td-empty">
                  <div className="timetable-empty-state">
                    <div className="timetable-empty-icon-wrapper">
                      <svg className="timetable-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                    </div>
                    <span className="timetable-empty-text">No classes scheduled</span>
                  </div>
                </td>
              </tr>
            ) : (
              timeSlots.map((slot, idx) => (
                <tr key={slot} className={`timetable-tr ${idx % 2 === 0 ? 'timetable-tr-even' : 'timetable-tr-odd'}`}>
                  <td className="timetable-td-time">
                    <div className="timetable-td-time-content">
                      <div className="timetable-td-time-bar"></div>
                      {slot}
                    </div>
                  </td>
                  {days.map(day => {
                    const entry = getEntry(day, slot);
                    const hasValidSubject = entry && entry.subject && entry.subject.name && entry.subject.name !== 'N/A';
                    
                    return (
                      <td key={`${day}-${slot}`} className="timetable-td">
                        {hasValidSubject ? (
                          <div className="timetable-cell">
                            <div className="timetable-subject-name">
                              {entry.subject.name}
                            </div>
                            <div className="timetable-teacher">
                              <svg className="timetable-teacher-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                              {entry.teacher?.name || 'TBA'}
                            </div>
                            <div className="timetable-room">
                              <svg className="timetable-room-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                              {entry.room?.name || 'TBA'}
                            </div>
                            {entry.subject?.type && (
                              <span className={`badge ${
                                entry.subject.type === 'theory' ? 'badge-theory' :
                                entry.subject.type === 'lab' ? 'badge-lab' :
                                'badge-elective'
                              }`}>
                                {entry.subject.type.toUpperCase()}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="timetable-cell-empty">—</div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="timetable-footer">
        <div className="timetable-legend">
          <div className="legend-item">
            <span className="legend-box legend-box-theory"></span>
            <span className="legend-text">Theory</span>
          </div>
          <div className="legend-item">
            <span className="legend-box legend-box-lab"></span>
            <span className="legend-text">Lab</span>
          </div>
          <div className="legend-item">
            <span className="legend-box legend-box-elective"></span>
            <span className="legend-text">Elective</span>
          </div>
        </div>
        <div className="timetable-slot-count">
          <div className="slot-count-box">
            <span className="slot-count-number">{timeSlots.length}</span>
            <span className="slot-count-text">time slot{timeSlots.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TimetableGrid;
