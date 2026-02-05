import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import Dashboard from './Dashboard';
import AttendanceHistory from './AttendanceHistory';
import Profile from './Profile';
import Settings from './Settings';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Default to open
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const handleLogin = (user: any) => {
    console.log('User logged in:', user);
    setIsLoggedIn(true);
    setShowSignup(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard theme={theme} />;
      case 'attendance':
        return <AttendanceHistory theme={theme} />;
      case 'profile':
        return <Profile theme={theme} />;
      case 'settings':
        return <Settings theme={theme} onThemeChange={setTheme} onLogout={handleLogout} />;
      default:
        return <Dashboard theme={theme} />;
    }
  };

  if (!isLoggedIn) {
    if (showSignup) {
      return <Signup onSignupSuccess={() => setShowSignup(false)} onBackToLogin={() => setShowSignup(false)} />;
    }
    return <Login onLogin={handleLogin} onShowSignup={() => setShowSignup(true)} />;
  }

  return (
    <div className={`flex h-screen w-screen overflow-hidden ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Sidebar Navigation */}
      <aside className={`
        ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg transition-all duration-300 ease-in-out flex-shrink-0
        ${isSidebarOpen ? 'w-64' : 'w-16'}
      `}>
        <div className="h-full flex flex-col">
          {/* Header with Logo/Title */}
          <div className={`p-4 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} flex items-center ${isSidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {isSidebarOpen && (
              <div className="flex items-center">
                <div className="p-2 bg-blue-600 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h1 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>DTR System</h1>
              </div>
            )}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            >
              <svg className={`w-6 h-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-2 overflow-y-auto">
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className={`w-full text-left px-3 py-3 rounded-lg transition flex items-center ${
                    currentPage === 'dashboard'
                      ? 'bg-blue-100 text-blue-600'
                      : theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                  } ${!isSidebarOpen && 'justify-center'}`}
                  title={!isSidebarOpen ? 'Dashboard' : ''}
                >
                  <svg className={`w-5 h-5 flex-shrink-0 ${isSidebarOpen && 'mr-3'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  {isSidebarOpen && <span>Dashboard</span>}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('attendance')}
                  className={`w-full text-left px-3 py-3 rounded-lg transition flex items-center ${
                    currentPage === 'attendance'
                      ? 'bg-blue-100 text-blue-600'
                      : theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                  } ${!isSidebarOpen && 'justify-center'}`}
                  title={!isSidebarOpen ? 'Attendance History' : ''}
                >
                  <svg className={`w-5 h-5 flex-shrink-0 ${isSidebarOpen && 'mr-3'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {isSidebarOpen && <span>Attendance History</span>}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('profile')}
                  className={`w-full text-left px-3 py-3 rounded-lg transition flex items-center ${
                    currentPage === 'profile'
                      ? 'bg-blue-100 text-blue-600'
                      : theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                  } ${!isSidebarOpen && 'justify-center'}`}
                  title={!isSidebarOpen ? 'Profile' : ''}
                >
                  <svg className={`w-5 h-5 flex-shrink-0 ${isSidebarOpen && 'mr-3'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {isSidebarOpen && <span>Profile</span>}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('settings')}
                  className={`w-full text-left px-3 py-3 rounded-lg transition flex items-center ${
                    currentPage === 'settings'
                      ? 'bg-blue-100 text-blue-600'
                      : theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                  } ${!isSidebarOpen && 'justify-center'}`}
                  title={!isSidebarOpen ? 'Settings' : ''}
                >
                  <svg className={`w-5 h-5 flex-shrink-0 ${isSidebarOpen && 'mr-3'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {isSidebarOpen && <span>Settings</span>}
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  );
}

export default App;
