import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const { user, login } = useAuth();
  const navigate = useNavigate();

  // If already logged in as admin, redirect to admin panel
  useEffect(() => {
    if (user && user.isAdmin) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const data = await login(email, password);
      if (data && data.isAdmin) {
        navigate('/admin');
      } else {
        setError('Access Denied: You do not have administrator privileges.');
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black font-sans p-4">
      <div className="w-full max-w-md bg-zinc-900 text-white rounded-2xl shadow-2xl overflow-hidden p-8 border border-zinc-800">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-bold text-white tracking-wide">
            Unfilterd<span className="text-orange-500">DK</span>
          </Link>
          <div className="mt-4">
            <span className="bg-orange-500 text-black text-xs font-extrabold uppercase px-3 py-1 rounded-full tracking-wider">
              Admin Portal
            </span>
          </div>
          <h2 className="text-2xl font-semibold text-white mt-4">Authorized Access Only</h2>
          <p className="text-zinc-500 text-sm mt-1">Please sign in with your administrative credentials</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-950/50 border-l-4 border-red-500 text-red-200 rounded-r-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-zinc-400 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@blog.com"
              className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-400 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-white"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-500 text-black font-extrabold py-3 rounded-lg hover:bg-orange-600 hover:text-white transition duration-200 cursor-pointer shadow-lg shadow-orange-500/20 disabled:opacity-50 flex items-center justify-center"
          >
            {submitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Verifying Credentials...
              </>
            ) : (
              'Authenticate'
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-zinc-600">
          This system is restricted to authorized personnel. All connections are logged.
          <br />
          <Link to="/" className="text-orange-500 font-semibold hover:underline block mt-3">
            Back to Public Website
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
