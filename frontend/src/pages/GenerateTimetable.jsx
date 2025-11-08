import React, { useState } from 'react';
import { timetableAPI } from '../utils/api';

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
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Generate Timetable</h1>
        <p className="text-gray-600">Create optimized timetables for all classes</p>
      </div>

      {/* Main Generation Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Automated Timetable Generation</h2>
            <p className="text-gray-600">
              Generate conflict-free timetables for all classes with intelligent scheduling
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 mb-6 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              System will automatically allocate:
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-start space-x-3">
                <div className="bg-emerald-100 p-1.5 rounded-lg mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">Lab Sessions</p>
                  <p className="text-xs text-gray-500">Continuous 2-3 hour blocks</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-emerald-100 p-1.5 rounded-lg mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">Elective Subjects</p>
                  <p className="text-xs text-gray-500">Parallel allocation across rooms</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-emerald-100 p-1.5 rounded-lg mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">Core Theory</p>
                  <p className="text-xs text-gray-500">Optimized distribution</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-emerald-100 p-1.5 rounded-lg mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">Conflict Resolution</p>
                  <p className="text-xs text-gray-500">Teacher, room & class validation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-5 mb-6 rounded-r-xl">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-semibold text-amber-900 mb-1">Prerequisites Check</h3>
                <p className="text-sm text-amber-800">
                  Ensure you have added all classes, teachers, subjects, rooms, and elective groups before generating.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`group relative overflow-hidden px-10 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 ${
                loading
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500'
                  : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white hover:shadow-xl hover:scale-105'
              }`}
            >
              {loading ? (
                <span className="flex items-center space-x-3">
                  <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generating Timetables...</span>
                </span>
              ) : (
                <span className="flex items-center space-x-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Timetable</span>
                </span>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-6 bg-rose-50 border-l-4 border-rose-400 p-5 rounded-r-xl animate-in slide-in-from-top">
              <div className="flex items-start">
                <svg className="h-6 w-6 text-rose-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="ml-4">
                  <h3 className="text-sm font-semibold text-rose-900 mb-1">Generation Failed</h3>
                  <p className="text-sm text-rose-800">{error}</p>
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="mt-6 bg-emerald-50 border-l-4 border-emerald-400 p-5 rounded-r-xl animate-in slide-in-from-top">
              <div className="flex items-start">
                <svg className="h-6 w-6 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="ml-4 flex-1">
                  <h3 className="text-sm font-semibold text-emerald-900 mb-1">Success!</h3>
                  <p className="text-sm text-emerald-800 mb-3">
                    Timetable generated successfully for {result.data?.length || 0} classes.
                  </p>
                  <a 
                    href="/view" 
                    className="inline-flex items-center text-sm font-semibold text-emerald-700 hover:text-emerald-900 transition"
                  >
                    View Timetables
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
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
            <div key={idx} className="text-center group">
              <div className="relative inline-flex items-center justify-center mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110 duration-300"></div>
                <div className="relative bg-gray-50 group-hover:bg-white p-4 rounded-2xl transition-colors">
                  <svg className="w-10 h-10 text-gray-700 group-hover:text-emerald-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <span className="absolute -top-2 -right-2 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  {item.step}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GenerateTimetable;
