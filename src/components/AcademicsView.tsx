import React, { useEffect, useState } from 'react';
import { GraduationCap, BookOpen, Building2, Award } from 'lucide-react';

export const AcademicsView: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'courses' | 'departments' | 'examinations'>('courses');
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ code: 'IT603', name: '', department: 'Information Technology', credits: '4', semester: '6th' });

  useEffect(() => {
    fetch('/api/courses').then(res => res.json()).then(setCourses);
    fetch('/api/departments').then(res => res.json()).then(setDepartments);
  }, []);

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    setCourses([...courses, { ...newCourse, id: `CRS-${Date.now()}` }]);
    setShowAddCourseModal(false);
    alert('Course added successfully!');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Academic Management</h2>
          <p className="text-xs text-slate-500">Departments, courses, curriculum, and examination schedules.</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button 
            type="button"
            aria-label="Add New Course"
            onClick={() => setShowAddCourseModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
          >
            + Add New Course
          </button>
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-medium">
            <button 
              onClick={() => setActiveTab('courses')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'courses' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}`}
            >
              Courses
            </button>
            <button 
              onClick={() => setActiveTab('departments')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'departments' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}`}
            >
              Departments
            </button>
            <button 
              onClick={() => setActiveTab('examinations')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'examinations' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}`}
            >
              Examinations
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 font-mono text-xs font-bold rounded-lg">{course.code}</span>
                <span className="text-xs font-semibold text-slate-500">{course.semester} Semester</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{course.name}</h3>
                <p className="text-xs text-slate-600">{course.department}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500">Credits</span>
                <span className="text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{course.credits} Credits</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'departments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg">
                {dept.code}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{dept.name}</h3>
                <p className="text-xs text-slate-600">HOD: <span className="font-semibold text-slate-800">{dept.hod}</span></p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Enrolled Students: <strong className="text-slate-900">{dept.totalStudents}</strong></span>
                <span className="text-emerald-600 font-semibold">Budget: {dept.budget}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'examinations' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-4 px-6">Examination Title</th>
                <th className="py-4 px-6">Course</th>
                <th className="py-4 px-6">Scheduled Date</th>
                <th className="py-4 px-6 text-right">Total Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6 font-bold text-slate-900">Odd Semester Mid-Term 2026</td>
                <td className="py-4 px-6 text-slate-700">Artificial Intelligence & ML (IT601)</td>
                <td className="py-4 px-6 text-slate-600">January 10, 2027</td>
                <td className="py-4 px-6 text-right font-bold text-blue-600">50 Marks</td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6 font-bold text-slate-900">End Semester Examination 2026</td>
                <td className="py-4 px-6 text-slate-700">Cloud Computing & DevOps (IT602)</td>
                <td className="py-4 px-6 text-slate-600">January 14, 2027</td>
                <td className="py-4 px-6 text-right font-bold text-blue-600">100 Marks</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
      {/* Add Course Modal */}
      {showAddCourseModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-900">Add New Academic Course</h3>
              <button onClick={() => setShowAddCourseModal(false)} className="text-slate-400 hover:text-slate-600 font-bold text-lg">&times;</button>
            </div>

            <form onSubmit={handleAddCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Course Code</label>
                <input 
                  type="text" 
                  required 
                  value={newCourse.code} 
                  onChange={e => setNewCourse({...newCourse, code: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Course Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Full-Stack Web Development"
                  value={newCourse.name} 
                  onChange={e => setNewCourse({...newCourse, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Department</label>
                  <select 
                    value={newCourse.department} 
                    onChange={e => setNewCourse({...newCourse, department: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                  >
                    <option value="Information Technology">Information Technology</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electronics & Communication">Electronics & Communication</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Credits</label>
                  <input 
                    type="number" 
                    value={newCourse.credits} 
                    onChange={e => setNewCourse({...newCourse, credits: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button 
                  type="button" 
                  onClick={() => setShowAddCourseModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30"
                >
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
