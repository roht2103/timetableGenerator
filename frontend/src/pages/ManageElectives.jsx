import React, { useState, useEffect } from 'react';
import { electiveAPI, classAPI, subjectAPI, teacherAPI, roomAPI } from '../utils/api';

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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Elective Groups</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gray-800 text-white px-5 py-2.5 rounded-lg hover:bg-gray-900 transition font-medium"
        >
          {showForm ? 'Cancel' : '+ Add Elective Group'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">{editingId ? 'Edit Elective Group' : 'Add New Elective Group'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2 text-sm font-medium">Group Name</label>
              <input
                type="text"
                value={formData.groupName}
                onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="e.g., TY IT Electives Group 1"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium">Classes (Select multiple)</label>
                <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto bg-gray-50">
                  {classes.map(cls => (
                    <label key={cls._id} className="flex items-center p-2 hover:bg-white cursor-pointer rounded transition">
                      <input
                        type="checkbox"
                        checked={formData.classIds.includes(cls._id)}
                        onChange={() => handleMultiSelect('classIds', cls._id)}
                        className="mr-2 rounded"
                      />
                      <span className="text-sm text-gray-700">{cls.year} {cls.name} - {cls.division}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium">Elective Subjects (Select multiple)</label>
                <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto bg-gray-50">
                  {subjects.map(subject => (
                    <label key={subject._id} className="flex items-center p-2 hover:bg-white cursor-pointer rounded transition">
                      <input
                        type="checkbox"
                        checked={formData.subjectIds.includes(subject._id)}
                        onChange={() => handleMultiSelect('subjectIds', subject._id)}
                        className="mr-2 rounded"
                      />
                      <span className="text-sm text-gray-700">{subject.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium">Teachers (Select multiple)</label>
                <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto bg-gray-50">
                  {teachers.map(teacher => (
                    <label key={teacher._id} className="flex items-center p-2 hover:bg-white cursor-pointer rounded transition">
                      <input
                        type="checkbox"
                        checked={formData.teacherIds.includes(teacher._id)}
                        onChange={() => handleMultiSelect('teacherIds', teacher._id)}
                        className="mr-2 rounded"
                      />
                      <span className="text-sm text-gray-700">{teacher.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium">Rooms (Select multiple)</label>
                <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto bg-gray-50">
                  {rooms.map(room => (
                    <label key={room._id} className="flex items-center p-2 hover:bg-white cursor-pointer rounded transition">
                      <input
                        type="checkbox"
                        checked={formData.roomIds.includes(room._id)}
                        onChange={() => handleMultiSelect('roomIds', room._id)}
                        className="mr-2 rounded"
                      />
                      <span className="text-sm text-gray-700">{room.name} ({room.type})</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button type="submit" className="bg-gray-800 text-white px-6 py-2.5 rounded-lg hover:bg-gray-900 transition font-medium">
                {editingId ? 'Update' : 'Add'} Elective Group
              </button>
              <button type="button" onClick={resetForm} className="bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-300 transition font-medium">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading elective groups...</p>
          </div>
        ) : electiveGroups.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No elective groups found. Add your first group!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {electiveGroups.map((group) => (
              <div key={group._id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 mb-3">{group.groupName}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 font-medium mb-1">Classes:</p>
                        <p className="text-gray-700">
                          {group.classIds?.map(c => `${c.year} ${c.name}-${c.division}`).join(', ') || 'None'}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 font-medium mb-1">Subjects:</p>
                        <p className="text-gray-700">
                          {group.subjectIds?.map(s => s.name).join(', ') || 'None'}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 font-medium mb-1">Teachers:</p>
                        <p className="text-gray-700">
                          {group.teacherIds?.map(t => t.name).join(', ') || 'None'}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 font-medium mb-1">Rooms:</p>
                        <p className="text-gray-700">
                          {group.roomIds?.map(r => r.name).join(', ') || 'None'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(group)}
                      className="text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 transition font-medium text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(group._id)}
                      className="text-rose-600 hover:text-rose-800 px-3 py-1.5 rounded-lg border border-rose-300 hover:bg-rose-50 transition font-medium text-sm"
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
