import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { AnnouncementPage } from './components/AnnouncementPage';
import { ProjectsPage } from './components/ProjectsPage';
import { EventsPage } from './components/EventsPage';
import { ProfilePage } from './components/ProfilePage';
import { LoginPage } from './components/LoginPage';
import { DailyTaskPage } from './components/DailyTaskPage';
import { AdminTasksPage } from './components/admin/AdminTasksPage';
import { AdminProjectsPage } from './components/admin/AdminProjectsPage';
import { AdminAnnouncementsPage } from './components/admin/AdminAnnouncementsPage';
import { AdminEventsPage } from './components/admin/AdminEventsPage';
import { AdminODRequestsPage } from './components/admin/AdminODRequestsPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AccessDenied } from './components/AccessDenied';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from './services/firebase';

import { Bell, Search, Menu, X, Home, Briefcase, Calendar as CalendarIcon, User, FileText, Settings, Shield, LogOut } from 'lucide-react';
import { useState } from 'react';

function AppContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, isAdmin } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-purple-50/50 relative">
        {/* Animated background orbs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Top Navigation Bar */}
        <nav className="bg-white/40 backdrop-blur-xl border-b border-white/50 sticky top-0 z-50 shadow-lg shadow-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-14 sm:h-16">
              {/* Logo and Brand */}
              <div className="flex items-center gap-3 sm:gap-8">
                <div className="flex items-center gap-2 group cursor-pointer">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 rounded-xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-semibold text-base sm:text-lg">TC</span>
                  </div>
                  <span className="text-gray-900 font-semibold text-base sm:text-lg hidden xs:block">TechClub Hub</span>
                </div>

                {/* Desktop Navigation Links */}
                <div className="hidden lg:flex items-center gap-1">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                        ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-md'
                      }`
                    }
                  >
                    Announcements
                  </NavLink>
                  <NavLink
                    to="/projects"
                    className={({ isActive }) =>
                      `px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                        ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-md'
                      }`
                    }
                  >
                    Projects
                  </NavLink>
                  <NavLink
                    to="/daily-task"
                    className={({ isActive }) =>
                      `px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                        ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-md'
                      }`
                    }
                  >
                    Daily Tasks
                  </NavLink>
                  <NavLink
                    to="/events"
                    className={({ isActive }) =>
                      `px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                        ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-md'
                      }`
                    }
                  >
                    Events
                  </NavLink>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      `px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                        ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-md'
                      }`
                    }
                  >
                    Profile
                  </NavLink>
                  {isAdmin && (
                    <NavLink
                      to="/admin/tasks"
                      className={({ isActive }) =>
                        `px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                          ? 'text-purple-700 bg-purple-100/80 backdrop-blur-md shadow-md'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-md'
                        }`
                      }
                    >
                      Admin
                    </NavLink>
                  )}
                </div>
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button className="p-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-110 hidden sm:block">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-110 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white animate-pulse"></span>
                </button>
                {currentUser && (
                  <>
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md flex items-center justify-center cursor-pointer hover:shadow-lg hover:scale-110 transition-all duration-300">
                      <span className="text-white text-sm font-medium">{currentUser.email?.substring(0, 2).toUpperCase()}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="hidden sm:flex p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-110"
                      title="Logout"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </>
                )}
                <button
                  className="lg:hidden p-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-white/50 bg-white/40 backdrop-blur-xl">
              <div className="px-4 py-3 space-y-1">
                <NavLink
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                      ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                      : 'text-gray-700 hover:bg-white/60 backdrop-blur-md'
                    }`
                  }
                >
                  <Home className="w-5 h-5" />
                  Announcements
                </NavLink>
                <NavLink
                  to="/projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                      ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                      : 'text-gray-700 hover:bg-white/60 backdrop-blur-md'
                    }`
                  }
                >
                  <Briefcase className="w-5 h-5" />
                  Projects
                </NavLink>
                <NavLink
                  to="/daily-task"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                      ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                      : 'text-gray-700 hover:bg-white/60 backdrop-blur-md'
                    }`
                  }
                >
                  <FileText className="w-5 h-5" />
                  Daily Tasks
                </NavLink>
                <NavLink
                  to="/events"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                      ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                      : 'text-gray-700 hover:bg-white/60 backdrop-blur-md'
                    }`
                  }
                >
                  <CalendarIcon className="w-5 h-5" />
                  Events
                </NavLink>
                <NavLink
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                      ? 'text-blue-700 bg-white/80 backdrop-blur-md shadow-md'
                      : 'text-gray-700 hover:bg-white/60 backdrop-blur-md'
                    }`
                  }
                >
                  <User className="w-5 h-5" />
                  Profile
                </NavLink>
                {isAdmin && (
                  <NavLink
                    to="/admin/tasks"
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${isActive
                        ? 'text-purple-700 bg-purple-100/80 backdrop-blur-md shadow-md'
                        : 'text-gray-700 hover:bg-white/60 backdrop-blur-md'
                      }`
                    }
                  >
                    <Shield className="w-5 h-5" />
                    Admin
                  </NavLink>
                )}
                {currentUser && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 text-red-600 hover:bg-red-50 backdrop-blur-md"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                )}
              </div>
            </div>
          )}
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6 relative z-10 pb-36 lg:pb-24">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/access-denied" element={<AccessDenied />} />

            <Route path="/" element={<ProtectedRoute><AnnouncementPage /></ProtectedRoute>} />
            <Route path="/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
            <Route path="/daily-task" element={<ProtectedRoute><DailyTaskPage /></ProtectedRoute>} />
            <Route path="/events" element={<ProtectedRoute><EventsPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

            <Route path="/admin/tasks" element={<ProtectedRoute requireAdmin><AdminTasksPage /></ProtectedRoute>} />
            <Route path="/admin/projects" element={<ProtectedRoute requireAdmin><AdminProjectsPage /></ProtectedRoute>} />
            <Route path="/admin/announcements" element={<ProtectedRoute requireAdmin><AdminAnnouncementsPage /></ProtectedRoute>} />
            <Route path="/admin/events" element={<ProtectedRoute requireAdmin><AdminEventsPage /></ProtectedRoute>} />
            <Route path="/admin/od-requests" element={<ProtectedRoute requireAdmin><AdminODRequestsPage /></ProtectedRoute>} />
          </Routes>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
          <div className="bg-white/60 backdrop-blur-2xl border-t border-white/60 shadow-2xl shadow-black/10">
            <div className="flex items-center justify-around px-2 py-3">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] ${isActive
                    ? 'bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-md text-blue-700 scale-110 shadow-lg'
                    : 'text-gray-500 hover:text-gray-700 hover:scale-105'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg' : ''
                      }`}>
                      <Home className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <span className="text-[9px] font-semibold">Home</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/projects"
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] ${isActive
                    ? 'bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-md text-blue-700 scale-110 shadow-lg'
                    : 'text-gray-500 hover:text-gray-700 hover:scale-105'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg' : ''
                      }`}>
                      <Briefcase className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <span className="text-[9px] font-semibold">Projects</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/daily-task"
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] ${isActive
                    ? 'bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-md text-blue-700 scale-110 shadow-lg'
                    : 'text-gray-500 hover:text-gray-700 hover:scale-105'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg' : ''
                      }`}>
                      <FileText className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <span className="text-[9px] font-semibold">Tasks</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/events"
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] ${isActive
                    ? 'bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-md text-blue-700 scale-110 shadow-lg'
                    : 'text-gray-500 hover:text-gray-700 hover:scale-105'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg' : ''
                      }`}>
                      <CalendarIcon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <span className="text-[9px] font-semibold">Events</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] ${isActive
                    ? 'bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-md text-blue-700 scale-110 shadow-lg'
                    : 'text-gray-500 hover:text-gray-700 hover:scale-105'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg' : ''
                      }`}>
                      <User className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <span className="text-[9px] font-semibold">Profile</span>
                  </>
                )}
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}