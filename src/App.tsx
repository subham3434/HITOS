import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { StudentsView } from './components/StudentsView';
import { AcademicsView } from './components/AcademicsView';
import { AttendanceView } from './components/AttendanceView';
import { FacultyView } from './components/FacultyView';
import { PlacementsView } from './components/PlacementsView';
import { AiResumeScreenerView } from './components/AiResumeScreenerView';
import { ReportsView } from './components/ReportsView';
import { AiAssistantView } from './components/AiAssistantView';
import { Campus3DView } from './components/Campus3DView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [activeRole, setActiveRole] = useState('ADMIN');
  const [notificationsCount, setNotificationsCount] = useState(2);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'students':
        return <StudentsView />;
      case 'academics':
        return <AcademicsView />;
      case 'attendance':
        return <AttendanceView />;
      case 'faculty':
        return <FacultyView />;
      case 'placements':
        return <PlacementsView />;
      case 'resumeAi':
        return <AiResumeScreenerView />;
      case 'reports':
        return <ReportsView />;
      case 'ai':
        return <AiAssistantView />;
      case 'campus3d':
        return <Campus3DView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F7FA] font-sans overflow-hidden text-slate-900">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header 
          collapsed={collapsed} 
          setCollapsed={setCollapsed} 
          activeRole={activeRole} 
          setActiveRole={setActiveRole} 
          notificationsCount={notificationsCount} 
        />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
