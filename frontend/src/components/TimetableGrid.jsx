import React from 'react';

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
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header with gradient */}
      <div className="p-6 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            {timetable.classId?.year} {timetable.classId?.name} - Division {timetable.classId?.division}
          </h2>
        </div>
        <p className="text-sm text-blue-200 flex items-center">
          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50 border-b-2 border-blue-200">
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-r border-gray-200 w-32 bg-gradient-to-br from-blue-100 to-indigo-100">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Time
                </div>
              </th>
              {days.map((day, idx) => {
                const dayColors = [
                  'text-blue-700',
                  'text-indigo-700',
                  'text-violet-700',
                  'text-purple-700',
                  'text-fuchsia-700',
                  'text-pink-700'
                ];
                return (
                  <th key={day} className={`px-6 py-4 text-center text-xs font-bold ${dayColors[idx]} uppercase tracking-wider border-r border-gray-200 last:border-r-0`}>
                    {day}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {timeSlots.length === 0 ? (
              <tr>
                <td colSpan={days.length + 1} className="px-6 py-16 text-center">
                  <div className="inline-flex flex-col items-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                    </div>
                    <span className="text-gray-500 font-medium">No classes scheduled</span>
                  </div>
                </td>
              </tr>
            ) : (
              timeSlots.map((slot, idx) => (
                <tr key={slot} className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gradient-to-r from-gray-50/50 via-blue-50/30 to-gray-50/50'} hover:bg-blue-50/40 transition-colors`}>
                  <td className="px-6 py-4 font-bold text-gray-900 text-sm border-r-2 border-blue-100 bg-gradient-to-br from-blue-50/50 to-indigo-50/50">
                    <div className="flex items-center">
                      <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full mr-3"></div>
                      {slot}
                    </div>
                  </td>
                  {days.map(day => {
                    const entry = getEntry(day, slot);
                    const hasValidSubject = entry && entry.subject && entry.subject.name && entry.subject.name !== 'N/A';
                    
                    return (
                      <td key={`${day}-${slot}`} className="px-4 py-3 border-r border-gray-100 last:border-r-0">
                        {hasValidSubject ? (
                          <div className="space-y-1.5 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <div className="font-bold text-gray-900 text-sm leading-tight">
                              {entry.subject.name}
                            </div>
                            <div className="flex items-center text-xs text-gray-600">
                              <svg className="w-3 h-3 mr-1.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                              {entry.teacher?.name || 'TBA'}
                            </div>
                            <div className="flex items-center text-xs text-gray-500">
                              <svg className="w-3 h-3 mr-1.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                              {entry.room?.name || 'TBA'}
                            </div>
                            {entry.subject?.type && (
                              <span className={`inline-block mt-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold shadow-sm ${
                                entry.subject.type === 'theory' ? 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border border-slate-300' :
                                entry.subject.type === 'lab' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white' :
                                'bg-gradient-to-r from-violet-600 to-purple-600 text-white'
                              }`}>
                                {entry.subject.type.toUpperCase()}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-center text-gray-200 text-lg py-6 font-light">—</div>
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

      {/* Footer with gradient */}
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50 border-t-2 border-blue-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 bg-gradient-to-r from-slate-100 to-slate-200 border border-slate-300 rounded shadow-sm"></span>
              <span className="text-gray-700 font-medium">Theory</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded shadow-sm"></span>
              <span className="text-gray-700 font-medium">Lab</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded shadow-sm"></span>
              <span className="text-gray-700 font-medium">Elective</span>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <div className="bg-white px-4 py-2 rounded-lg border border-blue-200 shadow-sm">
              <span className="text-blue-600 font-bold">{timeSlots.length}</span>
              <span className="text-gray-600 ml-1">time slot{timeSlots.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TimetableGrid;
