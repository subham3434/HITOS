import React from 'react';
import { FileText, Download, BarChart2, ShieldCheck, Printer } from 'lucide-react';

export const ReportsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Reports & Analytics</h2>
        <p className="text-xs text-slate-500">Generate, review, and export institutional compliance and academic reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: 'Student Enrollment & Demographics Report', desc: 'Comprehensive breakdown of student admissions across all B.Tech and M.Tech departments.', type: 'PDF / JSON' },
          { title: 'Semester Attendance Compliance Report', desc: 'Detailed attendance logs and shortage lists compliant with MAKAUT university guidelines.', type: 'CSV Report' },
          { title: 'Academic Performance & GPA Analytics', desc: 'Semester-wise grade distribution, rank lists, and scholarship evaluations.', type: 'Analytics Summary' },
          { title: 'Department Budget & Utilization Audit', desc: 'Financial allocations, laboratory equipment status, and research grants.', type: 'Financial PDF' },
        ].map((rep, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
            <div>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 font-semibold text-xs rounded-lg inline-block mb-3">{rep.type}</span>
              <h3 className="text-base font-bold text-slate-900 mb-1">{rep.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{rep.desc}</p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Generated for HIT Haldia</span>
              <button 
                onClick={() => alert(`Generating ${rep.title}... Download started successfully.`)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
