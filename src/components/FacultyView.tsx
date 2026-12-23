import React, { useEffect, useState } from 'react';
import { UserCheck, Mail, Phone, Building2 } from 'lucide-react';

export const FacultyView: React.FC = () => {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/faculty')
      .then(res => res.json())
      .then(data => {
        setFaculty(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Faculty Directory</h2>
          <p className="text-xs text-slate-500">Distinguished faculty members of Haldia Institute of Technology.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-slate-500">Loading faculty directory...</p>
        ) : (
          faculty.map((fac) => (
            <div key={fac.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl shadow-inner">
                  {fac.name.charAt(3) || 'F'}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{fac.name}</h3>
                  <p className="text-xs font-semibold text-blue-600">{fac.designation}</p>
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <p><strong>Department:</strong> {fac.department}</p>
                <p><strong>Specialization:</strong> {fac.specialization}</p>
                <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-slate-400" /> {fac.email}</p>
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-slate-400" /> {fac.phone}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
