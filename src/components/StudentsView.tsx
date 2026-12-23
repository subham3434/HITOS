import React, { useEffect, useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  Download, 
  MoreVertical, 
  Eye, 
  Edit, 
  Trash2, 
  X, 
  Check, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const StudentsView: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    dob: '2003-01-01',
    gender: 'Male',
    address: '',
    department: 'Information Technology',
    course: 'B.Tech Information Technology',
    academicYear: '3rd Year (6th Semester)',
    semester: '6th',
    registrationNumber: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    status: 'Active',
    gpa: '9.0',
    attendancePercentage: '90%'
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchStudents = () => {
    setLoading(true);
    fetch(`/api/students?search=${encodeURIComponent(searchQuery)}&department=${encodeURIComponent(selectedDept)}&year=${encodeURIComponent(selectedYear)}`)
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching students:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, [searchQuery, selectedDept, selectedYear]);

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const url = editingStudent ? `/api/students/${encodeURIComponent(editingStudent.id)}` : '/api/students';
    const method = editingStudent ? 'PUT' : 'POST';

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(async res => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || 'Failed to save student');
        }
        return res.json();
      })
      .then(() => {
        setShowAddModal(false);
        setEditingStudent(null);
        setSubmitting(false);
        fetchStudents();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      })
      .catch(err => {
        console.error('Error saving student:', err);
        setSubmitting(false);
        alert('Error saving student: ' + err.message);
      });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this student record?')) {
      fetch(`/api/students/${id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(() => fetchStudents())
        .catch(err => console.error('Error deleting student:', err));
    }
  };

  const handleOpenEdit = (student: any) => {
    setEditingStudent(student);
    setFormData(student);
    setShowAddModal(true);
  };

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setFormData({
      id: `HIT/IT/2026/${Math.floor(100 + Math.random() * 900)}`,
      name: '',
      email: '',
      phone: '',
      dob: '2003-05-15',
      gender: 'Male',
      address: 'Haldia, West Bengal',
      department: 'Information Technology',
      course: 'B.Tech Information Technology',
      academicYear: '3rd Year (6th Semester)',
      semester: '6th',
      registrationNumber: `2023HIT${Math.floor(1000 + Math.random() * 9000)}`,
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      gpa: '9.1',
      attendancePercentage: '92%'
    });
    setShowAddModal(true);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Student Management</h2>
          <p className="text-xs text-slate-500">Manage student admissions, profiles, academic standing, and records.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(students, null, 2));
              const downloadAnchor = document.createElement('a');
              downloadAnchor.setAttribute("href", dataStr);
              downloadAnchor.setAttribute("download", "HITOS_Students_Report.json");
              document.body.appendChild(downloadAnchor);
              downloadAnchor.click();
              downloadAnchor.remove();
            }}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export Report
          </button>
          <button 
            onClick={handleOpenAdd}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 shadow-lg shadow-blue-600/30"
          >
            <Plus className="w-4 h-4" /> Add Student
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-full sm:w-80 border border-slate-200">
          <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
          <input 
            type="text" 
            placeholder="Search by name, ID, or email..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400"
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Department:</span>
            <select 
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 outline-none"
            >
              <option value="All">All Departments</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electronics & Communication">Electronics & Communication</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Academic Year:</span>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 outline-none"
            >
              <option value="All">All Years</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-4 px-6">Student</th>
                <th className="py-4 px-6">Student ID</th>
                <th className="py-4 px-6">Department</th>
                <th className="py-4 px-6">Academic Year</th>
                <th className="py-4 px-6">GPA</th>
                <th className="py-4 px-6">Attendance</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">Loading student records...</td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">No student records found.</td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                        <div>
                          <p className="font-bold text-slate-900">{student.name}</p>
                          <p className="text-xs text-slate-500">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-xs font-semibold text-blue-600">{student.id}</td>
                    <td className="py-4 px-6 text-slate-700 font-medium">{student.department}</td>
                    <td className="py-4 px-6 text-slate-600 text-xs">{student.academicYear}</td>
                    <td className="py-4 px-6 font-bold text-slate-900">{student.gpa}</td>
                    <td className="py-4 px-6 text-slate-700 font-semibold">{student.attendancePercentage}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        student.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => { setSelectedStudent(student); setShowProfileDrawer(true); }}
                          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleOpenEdit(student)}
                          className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(student.id)}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-900">
                {editingStudent ? 'Edit Student Record' : 'Add New Student'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Student ID</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.id} 
                    onChange={e => setFormData({...formData, id: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Phone Number</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Department</label>
                  <select 
                    value={formData.department} 
                    onChange={e => setFormData({...formData, department: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                  >
                    <option value="Information Technology">Information Technology</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electronics & Communication">Electronics & Communication</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Academic Year</label>
                  <select 
                    value={formData.academicYear} 
                    onChange={e => setFormData({...formData, academicYear: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                  >
                    <option value="1st Year (2nd Semester)">1st Year (2nd Semester)</option>
                    <option value="2nd Year (4th Semester)">2nd Year (4th Semester)</option>
                    <option value="3rd Year (6th Semester)">3rd Year (6th Semester)</option>
                    <option value="4th Year (8th Semester)">4th Year (8th Semester)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">GPA</label>
                  <input 
                    type="text" 
                    value={formData.gpa} 
                    onChange={e => setFormData({...formData, gpa: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Attendance %</label>
                  <input 
                    type="text" 
                    value={formData.attendancePercentage} 
                    onChange={e => setFormData({...formData, attendancePercentage: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Status</label>
                  <select 
                    value={formData.status} 
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600 font-semibold"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Address</label>
                <textarea 
                  rows={2}
                  value={formData.address} 
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center gap-2"
                >
                  <Check className="w-4 h-4" /> {submitting ? 'Saving...' : (editingStudent ? 'Update Record' : 'Save Student')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Profile Drawer */}
      {showProfileDrawer && selectedStudent && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-end z-50">
          <div className="bg-white w-full max-w-lg h-full p-8 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h3 className="text-xl font-bold text-slate-900">Student Profile</h3>
                <button onClick={() => setShowProfileDrawer(false)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center pb-6 border-b border-slate-200">
                <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-blue-600 shadow-md" />
                <h4 className="text-xl font-bold text-slate-900">{selectedStudent.name}</h4>
                <p className="text-sm font-mono text-blue-600 font-semibold">{selectedStudent.id}</p>
                <p className="text-xs text-slate-500 mt-1">{selectedStudent.course}</p>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <h5 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Contact Information</h5>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>{selectedStudent.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <span>{selectedStudent.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>{selectedStudent.address}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <h5 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Academic Performance</h5>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Department</span>
                    <span className="font-semibold text-slate-900">{selectedStudent.department}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Academic Year</span>
                    <span className="font-semibold text-slate-900">{selectedStudent.academicYear}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Cumulative GPA</span>
                    <span className="font-bold text-blue-600">{selectedStudent.gpa}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Attendance Rate</span>
                    <span className="font-bold text-emerald-600">{selectedStudent.attendancePercentage}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex items-center justify-end">
              <button 
                onClick={() => setShowProfileDrawer(false)}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-colors text-sm"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
