import React, { useEffect, useState } from 'react';
import { Briefcase, Building2, CheckCircle, Clock, MapPin, Award, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export const PlacementsView: React.FC = () => {
  const [placementsData, setPlacementsData] = useState<{ drives: any[]; applications: any[] }>({ drives: [], applications: [] });
  const [loading, setLoading] = useState(true);

  const fetchPlacements = () => {
    fetch('/api/placements')
      .then(res => res.json())
      .then(data => {
        setPlacementsData(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPlacements();
  }, []);

  const handleApply = (company: string, role: string) => {
    fetch('/api/placements/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company, role, studentName: 'Subham Ranjan Basak' })
    })
      .then(res => res.json())
      .then(() => {
        fetchPlacements();
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        alert(`Successfully applied for ${company} (${role})!`);
      })
      .catch(err => console.error('Application error:', err));
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-700/50 text-blue-200 text-xs font-semibold mb-3 backdrop-blur-md">
            <Briefcase className="w-3.5 h-3.5" /> Haldia Institute of Technology • Career Cell
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight">Placement & Internship Portal</h2>
          <p className="text-blue-100 text-xs mt-1">Browse active company drives, verify eligibility criteria, and submit applications instantly.</p>
        </div>
        <div className="bg-blue-800/60 border border-blue-700/50 px-5 py-3 rounded-xl text-center">
          <p className="text-xs text-blue-300">2027 Batch Eligibility</p>
          <p className="text-lg font-bold text-white">9.24 CGPA (Eligible for Tier-1)</p>
        </div>
      </div>

      {/* Active Drives */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Active Placement & Internship Drives</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <p className="text-slate-500">Loading placement drives...</p>
          ) : (
            placementsData.drives.map((drive) => (
              <div key={drive.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{drive.logo}</span>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full">{drive.package}</span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">{drive.company}</h4>
                    <p className="text-xs text-blue-600 font-semibold">{drive.role}</p>
                  </div>
                  <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {drive.location}</p>
                    <p><strong>Min GPA:</strong> {drive.minGpa}+ &bull; <strong>Deadline:</strong> {drive.deadline}</p>
                  </div>
                </div>

                <button 
                  onClick={() => handleApply(drive.company, drive.role)}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" /> Apply for Drive
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Student Applications History */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900">Your Placement Applications</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Applied Date</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {placementsData.applications.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">{app.company}</td>
                  <td className="py-3 px-4 text-slate-700">{app.role}</td>
                  <td className="py-3 px-4 text-slate-500 text-xs">{app.appliedDate}</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
