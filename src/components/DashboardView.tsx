import React, { useEffect, useState } from 'react';
import { 
  Users, 
  UserCheck, 
  Building2, 
  CalendarCheck, 
  TrendingUp, 
  Award, 
  BookOpen, 
  Clock, 
  ArrowUpRight,
  GraduationCap
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const DashboardView: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching stats:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8">
          <GraduationCap className="w-64 h-64" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-700/50 text-blue-200 text-xs font-semibold mb-4 backdrop-blur-md">
            <Award className="w-3.5 h-3.5" /> Haldia Institute of Technology • Autonomous
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Welcome back, Subham Ranjan Basak!</h1>
          <p className="text-blue-100 text-sm leading-relaxed">
            B.Tech Information Technology (6th Semester). Department performance is operating at 94.8% efficiency with all upcoming examinations on schedule.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Students</p>
            <h3 className="text-2xl font-bold text-slate-900">{stats?.totalStudents || 0}</h3>
            <p className="text-xs text-emerald-600 mt-1 flex items-center font-medium">
              <TrendingUp className="w-3 h-3 mr-1" /> +12% from last semester
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Active Faculty</p>
            <h3 className="text-2xl font-bold text-slate-900">{stats?.totalFaculty || 0}</h3>
            <p className="text-xs text-emerald-600 mt-1 flex items-center font-medium">
              <UserCheck className="w-3 h-3 mr-1" /> 100% Verified Staff
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Departments</p>
            <h3 className="text-2xl font-bold text-slate-900">{stats?.totalDepartments || 0}</h3>
            <p className="text-xs text-blue-600 mt-1 flex items-center font-medium">
              <Building2 className="w-3 h-3 mr-1" /> AICTE Approved
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Avg Attendance</p>
            <h3 className="text-2xl font-bold text-slate-900">{stats?.averageAttendance || '92%'}</h3>
            <p className="text-xs text-emerald-600 mt-1 flex items-center font-medium">
              <CalendarCheck className="w-3 h-3 mr-1" /> Above Threshold
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Enrollment Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Monthly Student Enrollment</h3>
              <p className="text-xs text-slate-500">Growth trajectory across academic terms</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.monthlyEnrollment || []}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="students" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-900">Department Distribution</h3>
            <p className="text-xs text-slate-500">Student enrollment per branch</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.departmentDistribution || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs lg:col-span-2">
          <h3 className="text-base font-bold text-slate-900 mb-4">Recent System Activities</h3>
          <div className="space-y-4">
            {[
              { user: 'Subham Ranjan Basak', action: 'Updated Student Profile Records for IT Dept', time: '10 mins ago', icon: Users },
              { user: 'Dr. A. K. Sen', action: 'Submitted Mid-Term Examination Marks', time: '1 hour ago', icon: BookOpen },
              { user: 'System Admin', action: 'Generated Monthly Attendance Compliance Report', time: '3 hours ago', icon: CalendarCheck },
            ].map((act, i) => {
              const Icon = act.icon;
              return (
                <div key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{act.user}</p>
                    <p className="text-xs text-slate-600">{act.action}</p>
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {act.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4">Upcoming Examinations</h3>
          <div className="space-y-3">
            {[
              { course: 'Artificial Intelligence (IT601)', date: 'Jan 10, 2027', time: '10:00 AM' },
              { course: 'Cloud Computing (IT602)', date: 'Jan 14, 2027', time: '02:00 PM' },
              { course: 'Advanced DBMS (CSE501)', date: 'Jan 18, 2027', time: '10:00 AM' },
            ].map((exam, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-bold text-blue-600 mb-1">{exam.date} • {exam.time}</p>
                <p className="text-sm font-semibold text-slate-900">{exam.course}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
