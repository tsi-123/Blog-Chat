import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFileLines, 
  FaCheckDouble, 
  FaPenRuler, 
  FaTags, 
  FaUsers,
  FaPlus,
  FaArrowRight
} from 'react-icons/fa6';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/admin/stats', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to retrieve statistics');
        }

        const data = await res.json();
        setStats(data);
      } catch (err) {
        setError(err.message || 'An error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg">
        <p className="font-bold">Error</p>
        <p>{error}</p>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Total Posts', 
      value: stats?.totalPosts || 0, 
      icon: <FaFileLines className="h-6 w-6 text-blue-500" />,
      bg: 'bg-blue-50 border-blue-100',
      description: 'Total blog posts in DB'
    },
    { 
      title: 'Published Posts', 
      value: stats?.publishedPosts || 0, 
      icon: <FaCheckDouble className="h-6 w-6 text-green-500" />,
      bg: 'bg-green-50 border-green-100',
      description: 'Visible to public'
    },
    { 
      title: 'Drafts', 
      value: stats?.draftPosts || 0, 
      icon: <FaPenRuler className="h-6 w-6 text-yellow-500" />,
      bg: 'bg-yellow-50 border-yellow-100',
      description: 'Unpublished drafts'
    },
    { 
      title: 'Categories', 
      value: stats?.categoriesCount || 0, 
      icon: <FaTags className="h-6 w-6 text-purple-500" />,
      bg: 'bg-purple-50 border-purple-100',
      description: 'Active categories'
    },
    { 
      title: 'Registered Users', 
      value: stats?.usersCount || 0, 
      icon: <FaUsers className="h-6 w-6 text-pink-500" />,
      bg: 'bg-pink-50 border-pink-100',
      description: 'Authors & admin users'
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Top Welcome Title */}
      <div>
        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Overview Dashboard</h2>
        <p className="text-gray-500 mt-1">Real-time statistics and administrative actions for your blog.</p>
      </div>

      {/* Grid Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {statCards.map((card, i) => (
          <div 
            key={i} 
            className={`flex flex-col justify-between p-6 rounded-2xl border shadow-sm transition hover:shadow-md ${card.bg}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{card.title}</span>
              <div className="p-2 bg-white rounded-lg shadow-sm">{card.icon}</div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-gray-900">{card.value}</span>
              <p className="text-xs text-gray-500 mt-1 font-medium">{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Action Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        
        {/* Quick Actions Panel */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-150">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Management Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link 
              to="/admin/posts"
              className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-orange-500 hover:bg-orange-50/10 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 text-orange-600 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition">
                  <FaPlus className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-bold text-sm text-gray-800">Add New Post</span>
                  <span className="text-xs text-gray-500">Create & publish article</span>
                </div>
              </div>
              <FaArrowRight className="h-4 w-4 text-gray-400 group-hover:text-orange-500 group-hover:translate-x-1 transition" />
            </Link>

            <Link 
              to="/admin/categories"
              className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-orange-500 hover:bg-orange-50/10 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 text-orange-600 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition">
                  <FaTags className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-bold text-sm text-gray-800">Manage Categories</span>
                  <span className="text-xs text-gray-500">Add or edit categories</span>
                </div>
              </div>
              <FaArrowRight className="h-4 w-4 text-gray-400 group-hover:text-orange-500 group-hover:translate-x-1 transition" />
            </Link>
          </div>
        </div>

        {/* Documentation / Tips */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-150 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Publishing Workflow Guide</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Write drafts to prepare posts in advance, then toggle their status to <strong>published</strong> to display them instantly on the public website.
              Be sure to upload a high-quality featured image to ensure your article stands out on the front page banner.
            </p>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-400 border-t pt-4">
            <span>Admin Role privileges active</span>
            <span className="text-green-600 font-semibold flex items-center gap-1">
              <span className="h-2 w-2 bg-green-500 rounded-full animate-ping"></span> Connection Secure
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
