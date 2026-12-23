import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle2, AlertCircle, ArrowRight, Award } from 'lucide-react';

export const AiResumeScreenerView: React.FC = () => {
  const [resumeText, setResumeText] = useState(
    'Subham Ranjan Basak\nB.Tech Information Technology (6th Semester), Haldia Institute of Technology.\nSkills: React, TypeScript, Java Spring Boot, MySQL, REST APIs, Tailwind CSS, Python, Data Structures & Algorithms.\nProjects: HITOS Student Management System (Full-Stack Enterprise App), AI Campus Navigation System.\nAchievements: 9.24 CGPA, Dean List Scholar.'
  );
  const [jobTitle, setJobTitle] = useState('Software Engineer - University Graduate');
  const [company, setCompany] = useState('Google India');
  const [requirements, setRequirements] = useState('Proficiency in full-stack engineering, React, Java, algorithms, and strong academic standing.');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleScreenResume = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/gemini/screen-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobTitle, company, requirements })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Resume screening error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">AI Resume Screening & Career Matching</h2>
          <p className="text-xs text-slate-500">Match student resumes against active corporate job descriptions using Gemini AI.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-blue-600" /> Powered by Gemini
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
          <h3 className="text-base font-bold text-slate-900 mb-4">Candidate & Job Parameters</h3>
          <form onSubmit={handleScreenResume} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Company</label>
                <input 
                  type="text" 
                  value={company} 
                  onChange={e => setCompany(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Job Title</label>
                <input 
                  type="text" 
                  value={jobTitle} 
                  onChange={e => setJobTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Job Requirements</label>
              <textarea 
                rows={2}
                value={requirements} 
                onChange={e => setRequirements(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Student Resume & Skills Profile</label>
              <textarea 
                rows={5}
                value={resumeText} 
                onChange={e => setResumeText(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none font-mono text-xs"
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> {loading ? 'Analyzing with Gemini AI...' : 'Run AI Resume Match'}
            </button>
          </form>
        </div>

        {/* AI Analysis Result */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-4">Gemini AI Screening Report</h3>
            {result ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <div>
                    <p className="text-xs text-blue-600 font-bold uppercase">Match Score</p>
                    <p className="text-3xl font-extrabold text-blue-900">{result.matchScore}%</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                    {result.status || 'Recommended'}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700 uppercase">AI Summary</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{result.summary}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700 uppercase">Candidate Strengths</p>
                  <ul className="space-y-1">
                    {result.strengths?.map((s: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700 uppercase">Recommendations for Interview</p>
                  <ul className="space-y-1">
                    {result.recommendations?.map((r: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
                <FileText className="w-12 h-12 stroke-1" />
                <p className="text-sm">Click 'Run AI Resume Match' to generate Gemini AI career screening analysis.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
