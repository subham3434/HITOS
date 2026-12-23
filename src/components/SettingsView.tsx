import React from 'react';
import { Settings, Shield, User, Bell, Key, Globe, Check } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Settings & Preferences</h2>
        <p className="text-xs text-slate-500">Configure administrative parameters, role security, notifications, and institution preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4 md:col-span-1">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Navigation</h3>
          <div className="space-y-1">
            {['Account Settings', 'Security & Roles', 'Notification Preferences', 'System Preferences', 'Database Backup'].map((item, i) => (
              <button key={i} className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                i === 0 ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
              }`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6 md:col-span-2">
          <h3 className="text-base font-bold text-slate-900 pb-4 border-b border-slate-100">Account Profile Settings</h3>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Full Name</label>
                <input type="text" defaultValue="Subham Ranjan Basak" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Institution Email</label>
                <input type="email" defaultValue="subhamranjan46@gmail.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Department</label>
                <input type="text" defaultValue="Information Technology" disabled className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Role</label>
                <input type="text" defaultValue="Administrator / Student" disabled className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
              <button 
                onClick={() => alert('Settings updated successfully.')}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
