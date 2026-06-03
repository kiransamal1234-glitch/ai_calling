import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import { useSelector } from 'react-redux';
import store from './store';
import './App.css';

// Pages
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Leads from './pages/Leads';
import Tickets from './pages/Tickets';
import Analytics from './pages/Analytics';
import Billing from './pages/Billing';
import Settings from './pages/Settings';
import Website from './pages/Website';
import SmartLinks from './pages/SmartLinks';
import Campaigns from './pages/Campaigns';
import EnterpriseModules from './pages/EnterpriseModules';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OperationsHub from './pages/OperationsHub';
import AgentWorkspace from './pages/AgentWorkspace';

function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const user = useSelector((state) => state.auth.user);
  const isAgent = user?.role === 'agent';
  const navItems = isAgent
    ? [
        ['/app/agent-workspace', 'Agent Workspace', '☎'],
        ['/app/leads', 'My Leads', '📞'],
        ['/app/tickets', 'My Tickets', '🎫'],
        ['/app/operations', 'Knowledge Base', '◎'],
      ]
    : [
        ['/app', 'Dashboard', '📊'],
        ['/app/agents', 'Agents', '👥'],
        ['/app/leads', 'Leads', '📞'],
        ['/app/tickets', 'Tickets', '🎫'],
        ['/app/analytics', 'Analytics', '📈'],
        ['/app/smart-links', 'Smart Links', '🔗'],
        ['/app/campaigns', 'Campaigns', '🎯'],
        ['/app/billing', 'Billing', '💳'],
        ['/app/settings', 'Settings', '⚙️'],
        ['/app/modules', 'Modules', '▦'],
        ['/app/operations', 'Operations Hub', '◎'],
      ];

  return (
    <div className="flex h-screen bg-gray-100">
          {/* Sidebar */}
          <aside className={`bg-gray-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
            <div className="p-6">
              <h1 className={`text-xl font-bold ${!sidebarOpen && 'hidden'}`}>Call Center SaaS</h1>
            </div>
            <nav className="mt-10">
              {navItems.map(([to, label, icon]) => (
                <Link key={to} to={to} className="block px-6 py-3 hover:bg-gray-800">
                  {sidebarOpen ? label : icon}
                </Link>
              ))}
              <Link to="/" className="block px-6 py-3 hover:bg-gray-800">
                {sidebarOpen ? 'Website' : '↗'}
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <header className="bg-white shadow">
              <div className="px-6 py-4 flex justify-between items-center">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="text-gray-600 hover:text-gray-900"
                >
                  ☰
                </button>
                <div className="text-gray-600">
                  <span>{isAgent ? 'Agent workspace' : 'Operations workspace'}</span>
                  {user && <span className="ml-4 text-gray-500">{user.email}</span>}
                  <Link to="/login" className="ml-4 text-blue-700 hover:text-blue-900">Login</Link>
                </div>
              </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto bg-gray-100 p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="agent-workspace" element={<AgentWorkspace />} />
                <Route path="agents" element={<Agents />} />
                <Route path="leads" element={<Leads />} />
                <Route path="tickets" element={<Tickets />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="smart-links" element={<SmartLinks />} />
                <Route path="campaigns" element={<Campaigns />} />
                <Route path="billing" element={<Billing />} />
                <Route path="settings" element={<Settings />} />
                <Route path="modules" element={<EnterpriseModules />} />
                <Route path="operations" element={<OperationsHub />} />
              </Routes>
            </main>
          </div>
        </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Website />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/app/*" element={<AppShell />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
