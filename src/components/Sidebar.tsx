import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  UserCheck, 
  FileText, 
  Bot, 
  Box, 
  Settings, 
  LogOut,
  Building2,
  Briefcase,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, collapsed, setCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Student Management', icon: Users },
    { id: 'academics', label: 'Academic Management', icon: GraduationCap },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'faculty', label: 'Faculty Directory', icon: UserCheck },
    { id: 'placements', label: 'Placement Portal', icon: Briefcase },
    { id: 'resumeAi', label: 'AI Resume Screener', icon: Sparkles },
    { id: 'reports', label: 'Reports & Analytics', icon: FileText },
    { id: 'ai', label: 'Gemini AI & Docs', icon: Bot },
    { id: 'campus3d', label: '3D Campus Tour', icon: Box },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <aside className={`bg-[#172554] text-white transition-all duration-300 flex flex-col ${collapsed ? 'w-20' : 'w-72'} shadow-xl z-20`}>
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-blue-900/50">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg shadow-inner">
              HIT
            </div>
            <div>
              <h1 className="font-bold text-base tracking-wide">HITOS</h1>
              <p className="text-xs text-blue-300">Haldia Inst. of Tech</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 mx-auto rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg">
            HIT
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                  : 'text-blue-200 hover:bg-blue-800/50 hover:text-white'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* User Info Footer in Sidebar */}
      {!collapsed && (
        <div className="p-4 border-t border-blue-900/50 bg-blue-950/40">
          <div className="flex items-center gap-3">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" 
              alt="Subham Ranjan Basak" 
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-400"
            />
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">Subham Ranjan Basak</p>
              <p className="text-[11px] text-blue-300 truncate">B.Tech IT (6th Sem)</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
