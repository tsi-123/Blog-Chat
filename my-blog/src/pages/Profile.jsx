import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return null; // Let ProtectedRoute redirect
  }

  const joinDate = user.createdAt 
    ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Recently';

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-6">
      <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-10">
        <div className="bg-black p-6 text-center text-white relative">
          <div className="absolute top-4 left-4">
            <Link to="/" className="text-sm font-semibold hover:text-orange-500 transition">
              ← Back to Blog
            </Link>
          </div>
          <div className="w-24 h-24 bg-orange-500 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold shadow-lg mt-6">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold mt-4">{user.username}</h2>
          <p className="text-gray-400 text-sm">Blog Member</p>
        </div>

        <div className="p-8 space-y-6">
          <div>
            <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-1">Account details</h3>
            <div className="grid grid-cols-3 py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm font-medium">Username</span>
              <span className="col-span-2 text-gray-800 font-semibold">{user.username}</span>
            </div>
            <div className="grid grid-cols-3 py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm font-medium">Email Address</span>
              <span className="col-span-2 text-gray-800 font-semibold">{user.email}</span>
            </div>
            <div className="grid grid-cols-3 py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm font-medium">Member Since</span>
              <span className="col-span-2 text-gray-800 font-semibold">{joinDate}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-between">
            <Link
              to="/"
              className="bg-gray-100 text-gray-800 text-center font-bold px-6 py-3 rounded-lg hover:bg-gray-250 transition duration-200"
            >
              Continue Reading
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white font-bold px-6 py-3 rounded-lg hover:bg-red-600 cursor-pointer shadow-lg shadow-red-500/20 transition duration-200"
            >
              Logout from Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
