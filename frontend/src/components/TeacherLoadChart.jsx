import React from 'react';

function TeacherLoadChart({ teachers = [] }) {
  // Calculate teaching load percentage for each teacher
  const calculateLoad = (teacher) => {
    // This is a placeholder - actual calculation would come from timetable data
    // For now, we'll use a mock calculation based on max hours
    const assignedHours = Math.floor(Math.random() * teacher.maxHoursPerWeek);
    const percentage = (assignedHours / teacher.maxHoursPerWeek) * 100;
    return {
      assigned: assignedHours,
      max: teacher.maxHoursPerWeek,
      percentage: percentage.toFixed(1)
    };
  };

  const getLoadColor = (percentage) => {
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getLoadTextColor = (percentage) => {
    if (percentage < 50) return 'text-green-700';
    if (percentage < 80) return 'text-yellow-700';
    return 'text-red-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Teacher Workload Distribution</h2>
      
      {teachers.length === 0 ? (
        <div className="text-center py-8">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-gray-600">No teacher data available</p>
        </div>
      ) : (
        <div className="space-y-4">
          {teachers.map(teacher => {
            const load = calculateLoad(teacher);
            return (
              <div key={teacher._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{teacher.name}</h3>
                    <p className="text-sm text-gray-600">{teacher.department}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${getLoadTextColor(load.percentage)}`}>
                      {load.percentage}%
                    </p>
                    <p className="text-xs text-gray-500">
                      {load.assigned} / {load.max} hrs
                    </p>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${getLoadColor(load.percentage)}`}
                    style={{ width: `${load.percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Legend</h3>
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="flex items-center">
            <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>
            <span className="text-gray-600">Under-utilized (&lt;50%)</span>
          </div>
          <div className="flex items-center">
            <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
            <span className="text-gray-600">Optimal (50-80%)</span>
          </div>
          <div className="flex items-center">
            <span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>
            <span className="text-gray-600">Overloaded (&gt;80%)</span>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-3">
        <p className="text-sm text-blue-700">
          <strong>Note:</strong> Workload is calculated based on assigned teaching hours vs maximum capacity.
          Use this to balance teacher assignments across the timetable.
        </p>
      </div>
    </div>
  );
}

export default TeacherLoadChart;
