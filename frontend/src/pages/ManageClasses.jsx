import React, { useState, useEffect } from 'react';
import { classAPI } from '../utils/api';
import '../styles/pages.css';

function ManageClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    year: 'FY',
    division: 'A',
    strength: 60
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await classAPI.getAll();
      setClasses(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching classes:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await classAPI.update(editingId, formData);
      } else {
        await classAPI.create(formData);
      }
      fetchClasses();
      resetForm();
    } catch (error) {
      console.error('Error saving class:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await classAPI.delete(id);
        fetchClasses();
      } catch (error) {
        console.error('Error deleting class:', error);
      }
    }
  };

  const handleEdit = (classData) => {
    setFormData({
      name: classData.name,
      year: classData.year,
      division: classData.division,
      strength: classData.strength
    });
    setEditingId(classData._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      year: 'FY',
      division: 'A',
      strength: 60
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Classes</h1>
          <p style={{color: '#6b7280', marginTop: '0.5rem'}}>Configure academic classes and divisions</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
          style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}
        >
          {showForm ? (
            <>
              <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              <span>Cancel</span>
            </>
          ) : (
            <>
              <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Class</span>
            </>
          )}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{marginBottom: '1.5rem'}}>
          <div className="card-body">
            <h2 className="card-title">{editingId ? 'Edit Class' : 'Add New Class'}</h2>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Class Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    placeholder="e.g., IT, CS, MECH"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Year</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="form-select"
                    required
                  >
                    <option value="FY">First Year (FY)</option>
                    <option value="SY">Second Year (SY)</option>
                    <option value="TY">Third Year (TY)</option>
                    <option value="Final Year">Final Year</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Division</label>
                  <input
                    type="text"
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value.toUpperCase() })}
                    className="form-input"
                    placeholder="A, B, C"
                    maxLength="2"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Student Strength</label>
                  <input
                    type="number"
                    value={formData.strength}
                    onChange={(e) => setFormData({ ...formData, strength: parseInt(e.target.value) })}
                    className="form-input"
                    required
                    min="1"
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update Class' : 'Add Class'}
                </button>
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading classes...</p>
          </div>
        ) : classes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <p className="empty-text">No classes found</p>
            <p style={{color: '#9ca3af', fontSize: '0.875rem', marginTop: '0.25rem'}}>Add your first class to get started</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead className="table-header">
                <tr>
                  <th>Name</th>
                  <th>Year</th>
                  <th>Division</th>
                  <th>Strength</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="table-body">
                {classes.map((classData) => (
                  <tr key={classData._id}>
                    <td className="cell-name">{classData.name}</td>
                    <td>
                      <span className="badge badge-year">
                        {classData.year}
                      </span>
                    </td>
                    <td className="cell-text" style={{fontWeight: 500}}>{classData.division}</td>
                    <td className="cell-text">{classData.strength} students</td>
                    <td className="cell-actions">
                      <button
                        onClick={() => handleEdit(classData)}
                        className="btn btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(classData._id)}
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

export default ManageClasses;
