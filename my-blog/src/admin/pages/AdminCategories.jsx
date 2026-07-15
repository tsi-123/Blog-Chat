import React, { useState, useEffect } from 'react';
import { FaTrash, FaPen, FaPlus, FaCheck, FaXmark } from 'react-icons/fa6';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      if (!res.ok) {
        throw new Error('Failed to retrieve categories');
      }
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      setError(err.message || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setError('');
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name: name.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to create category');
      }

      setName('');
      fetchCategories();
      showSuccess('Category created successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim()) return;

    setError('');
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/categories/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name: editingName.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update category');
      }

      setEditingId(null);
      setEditingName('');
      fetchCategories();
      showSuccess('Category updated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category? This will not delete posts but might leave them uncategorized.')) {
      return;
    }

    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to delete category');
      }

      fetchCategories();
      showSuccess('Category deleted successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditingName(cat.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Page Title */}
      <div>
        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Blog Categories</h2>
        <p className="text-gray-500 mt-1">Add, update, or remove categories to organize your posts.</p>
      </div>

      {/* Message Notifications */}
      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg text-sm flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-red-500 hover:text-red-700">
            <FaXmark />
          </button>
        </div>
      )}
      {success && (
        <div className="p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-lg text-sm flex items-center justify-between">
          <span>{success}</span>
          <button onClick={() => setSuccess('')} className="text-green-500 hover:text-green-700">
            <FaXmark />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Create Category Form */}
        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm h-fit">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Create Category</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Life, Tech, Games"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-800"
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting || !name.trim()}
              className="w-full bg-orange-500 text-white font-bold py-2.5 rounded-lg hover:bg-orange-600 transition shadow-lg shadow-orange-500/20 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
            >
              <FaPlus />
              <span>Create Category</span>
            </button>
          </form>
        </div>

        {/* Categories List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-150 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-150">
            <h3 className="text-lg font-bold text-gray-800">Available Categories</h3>
          </div>

          {loading ? (
            <div className="p-8 flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-orange-500"></div>
            </div>
          ) : categories.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No categories found. Create one on the left!
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <div key={cat._id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                  {editingId === cat._id ? (
                    /* Editing State */
                    <div className="flex items-center gap-3 w-full mr-4">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm text-gray-800"
                        required
                        autoFocus
                      />
                      <button
                        onClick={() => handleUpdate(cat._id)}
                        disabled={submitting || !editingName.trim()}
                        className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition cursor-pointer"
                        title="Save Changes"
                      >
                        <FaCheck className="h-4 w-4" />
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-200 text-gray-600 p-2 rounded-lg hover:bg-gray-300 transition cursor-pointer"
                        title="Cancel"
                      >
                        <FaXmark className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    /* Static State */
                    <>
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-800 text-base">{cat.name}</span>
                        <span className="text-xs text-gray-400">Created: {new Date(cat.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(cat)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                          title="Edit Category"
                        >
                          <FaPen className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(cat._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                          title="Delete Category"
                        >
                          <FaTrash className="h-4 w-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default AdminCategories;
