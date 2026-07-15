import React, { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaChartLine, 
  FaFileLines, 
  FaTags, 
  FaArrowLeft, 
  FaRightFromBracket, 
  FaBars, 
  FaXmark,
  FaUser
} from 'react-icons/fa6';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin', link: 'Dashboard', icon: <FaChartLine /> },
    { path: '/admin/posts', link: 'Posts', icon: <FaFileLines /> },
    { path: '/admin/categories', link: 'Categories', icon: <FaTags /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      
      {/* Sidebar for Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Component */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-black text-white border-r border-gray-800 transition-transform duration-300 transform lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-800">
          <Link to="/admin" className="text-xl font-bold tracking-wider">
            Unfilterd<span className="text-orange-500">DK</span> <span className="text-xs uppercase bg-orange-500 text-white px-2 py-0.5 rounded ml-1 font-semibold">Admin</span>
          </Link>
          <button className="lg:hidden text-white focus:outline-none" onClick={() => setSidebarOpen(false)}>
            <FaXmark className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                    : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                }`
              }
            >
              {item.icon}
              {item.link}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link 
            to="/" 
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-gray-400 rounded-lg hover:bg-gray-900 hover:text-white transition-all"
          >
            <FaArrowLeft />
            <span>Public Website</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-red-400 rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-all text-left cursor-pointer"
          >
            <FaRightFromBracket />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top Header */}
        <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-500 focus:outline-none lg:hidden mr-4"
            >
              <FaBars className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-bold text-gray-800 hidden sm:block">Control Panel</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
              <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs">
                <FaUser />
              </div>
              <span className="max-w-[120px] truncate">{user?.username || 'Admin'}</span>
            </div>
          </div>
        </header>

        {/* Page Content Outlet */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;
