import React from 'react';
import { Bell, Search, ShieldAlert, Sparkles, User, Menu } from 'lucide-react';

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
  activeRole: string;
  setActiveRole: (role: string) => void;
  notificationsCount: number;
}

export const Header: React.FC<HeaderProps> = ({ collapsed, setCollapsed, activeRole, setActiveRole, notificationsCount }) => {
  const [showNotifications, setShowNotifications] = React.useState(false);

  return (
    <header className="h-18 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-xs sticky top-0 z-10">
      {/* Left: Sidebar toggle & Title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Haldia Institute of Technology</h2>
          <p className="text-xs text-slate-500">Student Management Information System (HITOS)</p>
        </div>
      </div>

      {/* Center: Search Bar */}
      <div className="hidden lg:flex items-center bg-slate-100 px-4 py-2 rounded-xl w-96 border border-slate-200 focus-within:border-blue-600 transition-colors">
        <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
        <input 
          type="text" 
          placeholder="Search students, courses, faculty, ID..." 
          className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400"
        />
      </div>

      {/* Right: Notifications, User Profile */}
      <div className="flex items-center gap-4 relative">
        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {notificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                {notificationsCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">Notifications</h4>
                <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-semibold">2 Unread</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <p className="font-bold text-slate-900">Semester Registration Open</p>
                  <p className="text-slate-600">Spring Semester 2027 registration is now live for B.Tech IT students.</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <p className="font-bold text-slate-900">AI Hackathon 2027</p>
                  <p className="text-slate-600">Haldia Institute of Technology annual coding hackathon announced.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowNotifications(false)}
                className="w-full py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Profile Card */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" 
            alt="Subham Ranjan Basak" 
            className="w-9 h-9 rounded-full object-cover border border-slate-300"
          />
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-slate-900 leading-tight">Subham Ranjan Basak</p>
            <p className="text-[11px] text-slate-500">B.Tech IT • HIT Haldia</p>
          </div>
        </div>
      </div>
    </header>
  );
};
