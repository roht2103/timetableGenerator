import React, { useState, useEffect } from 'react';
import { subjectAPI, teacherAPI, classAPI } from '../utils/api';
import '../styles/pages.css';

function ManageSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'theory',
    creditHours: 3,
    teacherId: '',
    classId: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [subjectRes, teacherRes, classRes] = await Promise.all([
        subjectAPI.getAll(),
        teacherAPI.getAll(),
        classAPI.getAll()
      ]);
      setSubjects(subjectRes.data.data);
      setTeachers(teacherRes.data.data);
      setClasses(classRes.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await subjectAPI.update(editingId, formData);
      } else {
        await subjectAPI.create(formData);
      }
      fetchData();
      resetForm();
    } catch (error) {
      console.error('Error saving subject:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      try {
        await subjectAPI.delete(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting subject:', error);
      }
    }
  };

  const handleEdit = (subject) => {
    setFormData({
      name: subject.name,
      type: subject.type,
      creditHours: subject.creditHours,
      teacherId: subject.teacherId._id || subject.teacherId,
      classId: subject.classId?._id || subject.classId || ''
    });
    setEditingId(subject._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'theory',
      creditHours: 3,
      teacherId: '',
      classId: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Manage Subjects</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? 'Cancel' : '+ Add Subject'}
        </button>
      </div>

      {showForm && (
        <div className="card">
          <div className="card-body">
            <h2 className="card-title">{editingId ? 'Edit Subject' : 'Add New Subject'}</h2>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Subject Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Class</label>
                  <select
                    value={formData.classId}
                    onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
                    className="form-select"
                    required
                  >
                    <option value="">Select Class</option>
                    {classes.map(cls => (
                      <option key={cls._id} value={cls._id}>
                        {cls.year} - {cls.name} (Div {cls.division})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="form-select"
                    required
                  >
                    <option value="theory">Theory</option>
                    <option value="lab">Lab</option>
                    <option value="elective">Elective</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Credit Hours (Weekly)</label>
                  <input
                    type="number"
                    value={formData.creditHours}
                    onChange={(e) => setFormData({ ...formData, creditHours: parseInt(e.target.value) })}
                    className="form-input"
                    required
                    min="1"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Assigned Teacher</label>
                  <select
                    value={formData.teacherId}
                    onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                    className="form-select"
                    required
                  >
                    <option value="">Select Teacher</option>
                    {teachers.map(teacher => (
                      <option key={teacher._id} value={teacher._id}>
                        {teacher.name} - {teacher.department}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Add'} Subject
                </button>
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading subjects...</p>
          </div>
        ) : subjects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <p className="empty-text">No subjects found. Add your first subject!</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead className="table-header">
                <tr>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Type</th>
                  <th>Credit Hours</th>
                  <th>Teacher</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="table-body">
                {subjects.map((subject) => (
                  <tr key={subject._id}>
                    <td className="cell-name">{subject.name}</td>
                    <td>
                      {subject.classId ? (
                        <span className="badge badge-blue">
                          {subject.classId.year} - {subject.classId.name} (Div {subject.classId.division})
                        </span>
                      ) : (
                        <span className="text-gray-400">Not assigned</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${
                        subject.type === 'theory' ? 'badge-slate' :
                        subject.type === 'lab' ? 'badge-emerald' :
                        'badge-amber'
                      }`}>
                        {subject.type}
                      </span>
                    </td>
                    <td className="cell-text">{subject.creditHours}</td>
                    <td className="cell-text">
                      {subject.teacherId?.name || 'N/A'}
                    </td>
                    <td className="cell-actions">
                      <button
                        onClick={() => handleEdit(subject)}
                        className="btn btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(subject._id)}
                        className="btn btn-delete"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageSubjects;
