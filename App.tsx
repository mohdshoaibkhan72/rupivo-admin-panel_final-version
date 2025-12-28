import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GitBranch, 
  ShieldAlert, 
  Settings, 
  FileText, 
  Map, 
  Sliders,
  UserCheck,
  ClipboardList,
  UserCog,
  BarChart3
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import LenderManager from './components/LenderManager';
import RuleEngine from './components/RuleEngine';
import RiskControls from './components/RiskControls';
import AuditLogs from './components/AuditLogs';
import RankingEngine from './components/RankingEngine';
import CustomerManager from './components/CustomerManager';
import GeoControls from './components/GeoControls';
import ApplicationManager from './components/ApplicationManager';
import UserManager from './components/UserManager';
import Reporting from './components/Reporting';

enum Tab {
  DASHBOARD = 'dashboard',
  APPLICATIONS = 'applications',
  LENDERS = 'lenders',
  CUSTOMERS = 'customers',
  USERS = 'users',
  REPORTING = 'reporting',
  RULES = 'rules',
  RANKING = 'ranking',
  GEOGRAPHY = 'geography',
  RISK = 'risk',
  AUDIT = 'audit'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD:
        return <Dashboard />;
      case Tab.APPLICATIONS:
        return <ApplicationManager />;
      case Tab.LENDERS:
        return <LenderManager />;
      case Tab.CUSTOMERS:
        return <CustomerManager />;
      case Tab.USERS:
        return <UserManager />;
      case Tab.REPORTING:
        return <Reporting />;
      case Tab.RULES:
        return <RuleEngine />;
      case Tab.RISK:
        return <RiskControls />;
      case Tab.AUDIT:
        return <AuditLogs />;
      case Tab.RANKING:
        return <RankingEngine />;
      case Tab.GEOGRAPHY:
        return <GeoControls />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            Module under development
          </div>
        );
    }
  };

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab; icon: any; label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
        activeTab === tab 
          ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon size={20} />
      {label}
    </button>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-blue-700 tracking-tight">RUPIVO</h1>
          <p className="text-xs text-gray-500 font-medium mt-1">Admin Rule Engine</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Main
          </div>
          <NavItem tab={Tab.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          <NavItem tab={Tab.APPLICATIONS} icon={ClipboardList} label="App Manager" />
          <NavItem tab={Tab.REPORTING} icon={BarChart3} label="Business Report" />
          <NavItem tab={Tab.LENDERS} icon={Users} label="Lender Manager" />
          <NavItem tab={Tab.CUSTOMERS} icon={UserCheck} label="Customer Manager" />
          
          <div className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Logic & Controls
          </div>
          <NavItem tab={Tab.RULES} icon={GitBranch} label="Eligibility Rules" />
          <NavItem tab={Tab.RANKING} icon={Sliders} label="Offer Ranking" />
          <NavItem tab={Tab.GEOGRAPHY} icon={Map} label="Geo Controls" />
          
          <div className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Security & Compliance
          </div>
          <NavItem tab={Tab.USERS} icon={UserCog} label="User Management" />
          <NavItem tab={Tab.RISK} icon={ShieldAlert} label="Risk & Fraud" />
          <NavItem tab={Tab.AUDIT} icon={FileText} label="Audit Logs" />
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">
              SA
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Super Admin</p>
              <p className="text-xs text-green-600">Access: Full</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0">
          <h2 className="text-lg font-semibold text-gray-800">
            {activeTab === Tab.REPORTING ? 'Analytics & Reports' : 
             activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace(/([A-Z])/g, ' $1').trim() + ' Panel'}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-md">
              System Operational
            </span>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <Settings size={20} />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;