import React, { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, XCircle, Plus, Calendar, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AttendanceView: React.FC = () => {
  const [attendance, setAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    studentId: 'HIT/IT/2023/001',
    studentName: 'Subham Ranjan Basak',
    subject: 'Artificial Intelligence & ML',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });

  const fetchAttendance = () => {
    fetch('/api/attendance')
      .then(res => res.json())
      .then(data => {
        setAttendance(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        setShowModal(false);
        fetchAttendance();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      })
      .catch(err => console.error('Error marking attendance:', err));
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Attendance Management</h2>
          <p className="text-xs text-slate-500">Track daily attendance logs, student percentages, and compliance reports.</p>
        </div>
        <button 
          type="button"
          aria-label="Mark Daily Attendance"
          onClick={() => setShowModal(true)}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Mark Daily Attendance
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-4 px-6">Student ID</th>
                <th className="py-4 px-6">Student Name</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Subject</th>
                <th className="py-4 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {loading ? (
                <tr><td colSpan={5} className="py-12 text-center text-slate-500">Loading attendance records...</td></tr>
              ) : (
                attendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs font-semibold text-blue-600">{rec.studentId}</td>
                    <td className="py-4 px-6 font-bold text-slate-900">{rec.studentName}</td>
                    <td className="py-4 px-6 text-slate-600 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" /> {rec.date}
                    </td>
                    <td className="py-4 px-6 text-slate-700 font-medium">{rec.subject}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        rec.status === 'Present' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        {rec.status === 'Present' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mark Attendance Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-900">Mark Daily Attendance</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 font-bold text-lg">&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Student Name</label>
                <input 
                  type="text" 
                  required 
                  value={form.studentName} 
                  onChange={e => setForm({...form, studentName: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Student ID</label>
                <input 
                  type="text" 
                  required 
                  value={form.studentId} 
                  onChange={e => setForm({...form, studentId: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Subject</label>
                <select 
                  value={form.subject} 
                  onChange={e => setForm({...form, subject: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                >
                  <option value="Artificial Intelligence & ML">Artificial Intelligence & ML</option>
                  <option value="Cloud Computing & DevOps">Cloud Computing & DevOps</option>
                  <option value="Advanced DBMS">Advanced DBMS</option>
                  <option value="Digital Signal Processing">Digital Signal Processing</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Date</label>
                  <input 
                    type="date" 
                    value={form.date} 
                    onChange={e => setForm({...form, date: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Status</label>
                  <select 
                    value={form.status} 
                    onChange={e => setForm({...form, status: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none font-semibold"
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center gap-2"
                >
                  <Check className="w-4 h-4" /> Save Attendance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
