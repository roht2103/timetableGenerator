import React, { useState, useEffect } from 'react';
import { classAPI, teacherAPI, subjectAPI, roomAPI } from '../utils/api';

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

  const StatCard = ({ title, value, icon, gradient, iconBg }) => (
    <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 overflow-hidden">
      <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`}></div>
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">{title}</p>
            <p className="text-4xl font-bold text-gray-900 mb-1">{value}</p>
          </div>
          <div className={`${iconBg} p-4 rounded-xl shadow-sm`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your timetable system</p>
      </div>
      
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-gray-900 mb-4"></div>
            <p className="text-gray-500">Loading statistics...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Classes" 
              value={stats.classes}
              gradient="bg-gradient-to-br from-blue-500 to-blue-600"
              iconBg="bg-gradient-to-br from-blue-50 to-blue-100"
              icon={
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
            />
            <StatCard 
              title="Total Teachers" 
              value={stats.teachers}
              gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
              iconBg="bg-gradient-to-br from-emerald-50 to-emerald-100"
              icon={
                <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />
            <StatCard 
              title="Total Subjects" 
              value={stats.subjects}
              gradient="bg-gradient-to-br from-violet-500 to-violet-600"
              iconBg="bg-gradient-to-br from-violet-50 to-violet-100"
              icon={
                <svg className="w-7 h-7 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              }
            />
            <StatCard 
              title="Total Rooms" 
              value={stats.rooms}
              gradient="bg-gradient-to-br from-amber-500 to-amber-600"
              iconBg="bg-gradient-to-br from-amber-50 to-amber-100"
              icon={
                <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              }
            />
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="/teachers" className="group relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 text-white py-4 px-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 font-semibold">
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="relative flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span>Manage Teachers</span>
                </div>
              </a>
              <a href="/subjects" className="group relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 text-white py-4 px-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 font-semibold">
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="relative flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>Manage Subjects</span>
                </div>
              </a>
              <a href="/generate" className="group relative overflow-hidden bg-gradient-to-br from-emerald-600 to-emerald-700 text-white py-4 px-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 font-semibold">
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="relative flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Timetable</span>
                </div>
              </a>
            </div>
          </div>

          {/* About Section */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-sm p-8 text-white">
            <div className="flex items-start space-x-4">
              <div className="bg-white bg-opacity-10 p-3 rounded-xl">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">About NEP Timetable Generator</h2>
                <p className="text-gray-300 leading-relaxed">
                  This system generates conflict-free academic timetables while respecting teacher availability,
                  room capacity, credit hours, elective batch allocations, and NEP 2020 guidelines. It uses a
                  constraint-based scheduling engine with backtracking to ensure optimal timetable allocation.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
