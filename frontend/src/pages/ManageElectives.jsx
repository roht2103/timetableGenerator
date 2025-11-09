import React, { useState, useEffect } from 'react';
import { electiveAPI, classAPI, subjectAPI, teacherAPI, roomAPI } from '../utils/api';
import '../styles/pages.css';

function ManageElectives() {
  const [electiveGroups, setElectiveGroups] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    groupName: '',
    classIds: [],
    subjectIds: [],
    teacherIds: [],
    roomIds: []
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [electiveRes, classRes, subjectRes, teacherRes, roomRes] = await Promise.all([
        electiveAPI.getAll(),
        classAPI.getAll(),
        subjectAPI.getAll(),
        teacherAPI.getAll(),
        roomAPI.getAll()
      ]);
      setElectiveGroups(electiveRes.data.data);
      setClasses(classRes.data.data);
      setSubjects(subjectRes.data.data.filter(s => s.type === 'elective'));
      setTeachers(teacherRes.data.data);
      setRooms(roomRes.data.data);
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
        await electiveAPI.update(editingId, formData);
      } else {
        await electiveAPI.create(formData);
      }
      fetchData();
      resetForm();
    } catch (error) {
      console.error('Error saving elective group:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this elective group?')) {
      try {
        await electiveAPI.delete(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting elective group:', error);
      }
    }
  };

  const handleEdit = (group) => {
    setFormData({
      groupName: group.groupName,
      classIds: group.classIds.map(c => c._id || c),
      subjectIds: group.subjectIds.map(s => s._id || s),
      teacherIds: group.teacherIds.map(t => t._id || t),
      roomIds: group.roomIds.map(r => r._id || r)
    });
    setEditingId(group._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      groupName: '',
      classIds: [],
      subjectIds: [],
      teacherIds: [],
      roomIds: []
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleMultiSelect = (field, value) => {
    const currentValues = formData[field];
    if (currentValues.includes(value)) {
      setFormData({
        ...formData,
        [field]: currentValues.filter(v => v !== value)
      });
    } else {
      setFormData({
        ...formData,
        [field]: [...currentValues, value]
      });
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Manage Elective Groups</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? 'Cancel' : '+ Add Elective Group'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{marginBottom: '1.5rem'}}>
          <div className="card-body">
            <h2 className="card-title">{editingId ? 'Edit Elective Group' : 'Add New Elective Group'}</h2>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label className="form-label">Group Name</label>
                <input
                  type="text"
                  value={formData.groupName}
                  onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
                  className="form-input"
                  placeholder="e.g., TY IT Electives Group 1"
                  required
                />
              </div>

              <div className="form-grid form-grid-2">
                <div className="form-group">
                  <label className="form-label">Classes (Select multiple)</label>
                  <div className="multi-select-box">
                    {classes.map(cls => (
                      <label key={cls._id} className="multi-select-item">
                        <input
                          type="checkbox"
                          checked={formData.classIds.includes(cls._id)}
                          onChange={() => handleMultiSelect('classIds', cls._id)}
                          className="multi-select-checkbox"
                        />
                        <span className="multi-select-text">{cls.year} {cls.name} - {cls.division}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Elective Subjects (Select multiple)</label>
                  <div className="multi-select-box">
                    {subjects.map(subject => (
                      <label key={subject._id} className="multi-select-item">
                        <input
                          type="checkbox"
                          checked={formData.subjectIds.includes(subject._id)}
                          onChange={() => handleMultiSelect('subjectIds', subject._id)}
                          className="multi-select-checkbox"
                        />
                        <span className="multi-select-text">{subject.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Teachers (Select multiple)</label>
                  <div className="multi-select-box">
                    {teachers.map(teacher => (
                      <label key={teacher._id} className="multi-select-item">
                        <input
                          type="checkbox"
                          checked={formData.teacherIds.includes(teacher._id)}
                          onChange={() => handleMultiSelect('teacherIds', teacher._id)}
                          className="multi-select-checkbox"
                        />
                        <span className="multi-select-text">{teacher.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Rooms (Select multiple)</label>
                  <div className="multi-select-box">
                    {rooms.map(room => (
                      <label key={room._id} className="multi-select-item">
                        <input
                          type="checkbox"
                          checked={formData.roomIds.includes(room._id)}
                          onChange={() => handleMultiSelect('roomIds', room._id)}
                          className="multi-select-checkbox"
                        />
                        <span className="multi-select-text">{room.name} ({room.type})</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Add'} Elective Group
                </button>
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading elective groups...</p>
          </div>
        ) : electiveGroups.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className="empty-text">No elective groups found. Add your first group!</p>
          </div>
        ) : (
          <div className="elective-groups-list">
            {electiveGroups.map((group) => (
              <div key={group._id} className="elective-group-card">
                <div className="elective-group-content">
                  <div className="elective-group-body">
                    <h3 className="elective-group-title">{group.groupName}</h3>
                    <div className="elective-group-details">
                      <div className="elective-detail-item">
                        <p className="elective-detail-label">Classes:</p>
                        <p className="elective-detail-value">
                          {group.classIds?.map(c => `${c.year} ${c.name}-${c.division}`).join(', ') || 'None'}
                        </p>
                      </div>
                      <div className="elective-detail-item">
                        <p className="elective-detail-label">Subjects:</p>
                        <p className="elective-detail-value">
                          {group.subjectIds?.map(s => s.name).join(', ') || 'None'}
                        </p>
                      </div>
                      <div className="elective-detail-item">
                        <p className="elective-detail-label">Teachers:</p>
                        <p className="elective-detail-value">
                          {group.teacherIds?.map(t => t.name).join(', ') || 'None'}
                        </p>
                      </div>
                      <div className="elective-detail-item">
                        <p className="elective-detail-label">Rooms:</p>
                        <p className="elective-detail-value">
                          {group.roomIds?.map(r => r.name).join(', ') || 'None'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="elective-group-actions">
                    <button
                      onClick={() => handleEdit(group)}
                      className="btn btn-edit-bordered"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(group._id)}
                      className="btn btn-delete-bordered"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageElectives;
