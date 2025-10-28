'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Inter } from 'next/font/google';
import './globals.css';


const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [currentActivity, setCurrentActivity] = useState('Work Activity');
  const [isActivityDropdownOpen, setIsActivityDropdownOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('Light Mode');
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const pathname = usePathname();

  const activities = [
    'Work Activity',
    'Teaching',
    'Meeting',
    'Break',
    'Administrative',
  ];

  const themes = [
    { name: 'Light Mode', icon: 'light_mode' },
    { name: 'Dark Mode', icon: 'dark_mode' },
    { name: 'System', icon: 'settings' },
  ];

  const menuItems = [
    { label: 'Overview', route: '/teacher', icon: 'dashboard' },
    { label: 'Lesson Planning', route: '/teacher/lesson-planning', icon: 'menu_book' },
    { label: 'Attendance', route: '/teacher/attendance', icon: 'event_available' },
    { label: 'Student Activity Tracking', route: '/student-activity', icon: 'track_changes' },
    { label: 'Report', route: '/teacher/report', icon: 'assessment' },
    { label: 'Parent Communication', route: '/parent-communication', icon: 'chat' },
    { label: 'Examination Management', route: '/exams', icon: 'assignment' },
    { label: 'School Events', route: '/events', icon: 'event' },
  ];

  const bottomMenuItems = [
    { label: 'Help', route: '/help', icon: 'help_outline' },
    { label: 'Settings', route: '/settings', icon: 'settings' },
    { label: 'Support', route: '/support', icon: 'support_agent' },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      setSidebarOpen(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => isMobile && setSidebarOpen(false);
  const isActive = (route: string) => pathname === route;

  return (
    <html lang="en" className={currentTheme === 'Dark Mode' ? 'dark' : ''}>
        <head>
        {/* ✅ Add Material Icons CDN properly */}
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900`}>
        <div className="flex h-screen overflow-hidden">
          {/* ===== Sidebar ===== */}
          <aside
            className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'
            }`}
          >
            <div className="flex flex-col h-full">
              {/* Logo */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h1
                  className={`text-xl font-bold text-primary-600 dark:text-white ${
                    !sidebarOpen ? 'hidden' : 'block'
                  }`}
                >
                  SchoolEase
                </h1>
                <button
                  onClick={toggleSidebar}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white lg:hidden"
                >
                  <span className="material-icons">close</span>
                </button>
              </div>

              {/* Menu */}
              <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-2">
                  {menuItems.map((item) => (
                    <li key={item.route}>
                      <a
                        href={item.route}
                        onClick={closeSidebar}
                        className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                          isActive(item.route)
                            ? 'bg-orange-50 text-orange-600 dark:bg-gray-700 dark:text-white'
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                        }`}
                      >
                        <span className="material-icons mr-3">{item.icon}</span>
                        <span className={!sidebarOpen ? 'lg:hidden' : ''}>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Bottom menu */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <ul className="space-y-1">
                  {bottomMenuItems.map((item) => (
                    <li key={item.route}>
                      <a
                        href={item.route}
                        className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                          isActive(item.route)
                            ? 'bg-orange-50 text-orange-600 dark:bg-gray-700 dark:text-white'
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                        }`}
                      >
                        <span className="material-icons mr-3">{item.icon}</span>
                        <span className={!sidebarOpen ? 'lg:hidden' : ''}>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* ===== Main Content ===== */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Topbar */}
            <header className="bg-white dark:bg-gray-800 shadow-sm z-30">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center">
                  <button
                    onClick={toggleSidebar}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white focus:outline-none"
                  >
                    <span className="material-icons">menu</span>
                  </button>
                  <h2 className="ml-4 text-lg font-semibold text-gray-800 dark:text-white">
                    {menuItems.find((item) => isActive(item.route))?.label || 'Dashboard'}
                  </h2>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Activity dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsActivityDropdownOpen(!isActivityDropdownOpen)}
                      className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                    >
                      <span className="material-icons mr-2">assignment</span>
                      <span>{currentActivity}</span>
                      <span className="material-icons ml-1">expand_more</span>
                    </button>
                    {isActivityDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50">
                        {activities.map((activity) => (
                          <button
                            key={activity}
                            onClick={() => {
                              setCurrentActivity(activity);
                              setIsActivityDropdownOpen(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            {activity}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Theme toggle */}
                  <div className="relative">
                    <button
                      onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
                      className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"
                    >
                      <span className="material-icons">
                        {currentTheme === 'Dark Mode' ? 'dark_mode' : 'light_mode'}
                      </span>
                    </button>
                    {isThemeDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50">
                        {themes.map((theme) => (
                          <button
                            key={theme.name}
                            onClick={() => {
                              setCurrentTheme(theme.name);
                              setIsThemeDropdownOpen(false);
                              if (theme.name === 'Dark Mode')
                                document.documentElement.classList.add('dark');
                              else document.documentElement.classList.remove('dark');
                            }}
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <span className="material-icons mr-2">{theme.icon}</span>
                            {theme.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Notifications */}
                  <button className="relative p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white">
                    <span className="material-icons">notifications</span>
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>

                  {/* Profile */}
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-medium">
                      AD
                    </div>
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 hidden md:inline">
                      Admin
                    </span>
                  </div>
                </div>
              </div>
            </header>

            {/* Main content area */}
            <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
