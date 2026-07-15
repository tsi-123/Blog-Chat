import React, { useState, useEffect } from 'react';
import { 
  FaPlus, 
  FaMagnifyingGlass, 
  FaFilter, 
  FaSort, 
  FaPen, 
  FaTrash, 
  FaImage, 
  FaEye,
  FaEyeSlash,
  FaCheck,
  FaXmark,
  FaCloudArrowUp
} from 'react-icons/fa6';

const AdminPosts = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Filters & Sorting states
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Form / Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null); // null for create mode
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [featuredType, setFeaturedType] = useState('none');
  const [status, setStatus] = useState('published');
  const [postDate, setPostDate] = useState(new Date().toISOString().split('T')[0]);

  // Fetching categories to populate dropdowns
  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  // Fetching posts based on search, filter, and sort
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedStatus) params.append('status', selectedStatus);
      if (sortBy) params.append('sortBy', sortBy);
      if (sortOrder) params.append('order', sortOrder);

      const res = await fetch(`/api/admin/posts?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Failed to fetch posts');
      }

      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err.message || 'An error occurred while loading posts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPosts();
    }, 300); // Debounce search

    return () => clearTimeout(delayDebounceFn);
  }, [search, selectedCategory, selectedStatus, sortBy, sortOrder]);

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleOpenCreateModal = () => {
    setEditingPost(null);
    setTitle('');
    setDescription('');
    setImage('');
    setCategory(categories[0]?.name || 'Tech'); // default to first category or Tech
    setFeaturedType('none');
    setStatus('published');
    setPostDate(new Date().toISOString().split('T')[0]);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (post) => {
    setEditingPost(post);
    setTitle(post.title);
    setDescription(post.description || '');
    setImage(post.image || '');
    setCategory(post.category || 'Tech');
    setFeaturedType(post.featuredType || 'none');
    setStatus(post.status || 'published');
    setPostDate(post.date ? new Date(post.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
    setIsModalOpen(true);
  };

  // Handle image file upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to upload image');
      }

      setImage(data.url);
      showSuccess('Image uploaded successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  // Submit create or edit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !category) {
      setError('Title and Category are required');
      return;
    }

    setSubmitting(true);
    setError('');
    
    const postData = {
      title: title.trim(),
      description: description.trim(),
      image,
      category,
      featuredType,
      status,
      date: postDate,
    };

    try {
      const token = localStorage.getItem('token');
      const url = editingPost ? `/api/posts/${editingPost._id}` : '/api/posts';
      const method = editingPost ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(postData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to save post');
      }

      setIsModalOpen(false);
      fetchPosts();
      showSuccess(editingPost ? 'Post updated successfully!' : 'Post created successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete post
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this post? This action cannot be undone.')) {
      return;
    }

    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to delete post');
      }

      fetchPosts();
      showSuccess('Post removed successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  // Toggle publish/unpublish status directly from list
  const handleToggleStatus = async (post) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/posts/${post._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to toggle status');
      }

      fetchPosts();
      showSuccess(`Post ${newStatus === 'published' ? 'published' : 'saved as draft'}!`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Manage Posts</h2>
          <p className="text-gray-500 mt-1">Create, search, edit, publish, and delete blog articles.</p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="bg-orange-500 text-white px-5 py-2.5 rounded-lg hover:bg-orange-600 transition shadow-lg shadow-orange-500/20 font-bold flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
        >
          <FaPlus />
          <span>New Article</span>
        </button>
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

      {/* Filters and Search Bar */}
      <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-sm flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
          
          {/* Search bar */}
          <div className="relative md:col-span-2">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <FaMagnifyingGlass />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts by title or body..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm text-gray-800"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm"><FaFilter /></span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm text-gray-850 bg-white"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm"><FaEye /></span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm text-gray-850 bg-white"
            >
              <option value="">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          {/* Sort By options */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm"><FaSort /></span>
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-sm text-gray-850 bg-white"
            >
              <option value="date-desc">Newest Date</option>
              <option value="date-asc">Oldest Date</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
            </select>
          </div>

        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-2xl border border-gray-150 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No blog articles found. Start by creating a new article!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-150 text-gray-500 text-xs uppercase font-bold tracking-wider">
                  <th className="px-6 py-4">Image</th>
                  <th className="px-6 py-4">Article</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Featured</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {posts.map((post) => (
                  <tr key={post._id} className="hover:bg-gray-50/50 transition">
                    <td className="px-6 py-4">
                      {post.image ? (
                        <img 
                          src={post.image.startsWith('http') || post.image.startsWith('/') ? post.image : `/api/${post.image}`} 
                          alt="" 
                          className="h-10 w-14 object-cover rounded-lg border border-gray-200"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x70?text=No+Image';
                          }}
                        />
                      ) : (
                        <div className="h-10 w-14 bg-gray-150 flex items-center justify-center text-gray-400 rounded-lg">
                          <FaImage />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 max-w-xs md:max-w-sm">
                      <span className="font-bold text-gray-900 block truncate">{post.title}</span>
                      <span className="text-xs text-gray-450 block truncate">{post.description || 'No description'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-750 font-semibold text-xs rounded-full uppercase">
                        {post.category || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                      {post.date ? new Date(post.date).toISOString().split('T')[0] : 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      {post.featuredType && post.featuredType !== 'none' ? (
                        <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded">
                          {post.featuredType}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">No</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleStatus(post)}
                        className={`px-3 py-1 text-xs font-bold rounded-full cursor-pointer transition ${
                          post.status === 'published' 
                            ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                            : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        }`}
                        title="Click to toggle status"
                      >
                        {post.status === 'published' ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEditModal(post)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                          title="Edit Article"
                        >
                          <FaPen className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(post._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                          title="Delete Article"
                        >
                          <FaTrash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-gray-150 animate-modalUp">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-150 flex items-center justify-between bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900">
                {editingPost ? 'Edit Blog Article' : 'Create Blog Article'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition cursor-pointer"
              >
                <FaXmark className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Article Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a compelling title..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-800"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description / Content</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write post content or description..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-850"
                />
              </div>

              {/* Grid: Category and Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-850 bg-white"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat.name}>{cat.name}</option>
                    ))}
                    {categories.length === 0 && (
                      <option value="Tech">Tech (Default)</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Publish Date</label>
                  <input
                    type="date"
                    value={postDate}
                    onChange={(e) => setPostDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-800"
                  />
                </div>
              </div>

              {/* Grid: Featured Type and Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Featured Type</label>
                  <select
                    value={featuredType}
                    onChange={(e) => setFeaturedType(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-850 bg-white"
                  >
                    <option value="none">None (Standard Post)</option>
                    <option value="big">Big (Hero Main Banner)</option>
                    <option value="small">Small (Right-side Banner)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-850 bg-white"
                  >
                    <option value="published">Published (Visible instantly)</option>
                    <option value="draft">Draft (Saved privately)</option>
                  </select>
                </div>
              </div>

              {/* Featured Image URL & File Upload */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">Featured Image</label>
                
                {/* File Upload Box */}
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="flex-1 w-full">
                    <input
                      type="text"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="Paste Image URL (/Img/rocket.jpg or external)..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-gray-800 text-sm mb-2"
                    />
                    
                    <div className="relative flex items-center justify-center px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50/5 transition cursor-pointer">
                      <input
                        type="file"
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={uploading}
                      />
                      <div className="text-center text-sm text-gray-500 flex flex-col items-center gap-1">
                        <FaCloudArrowUp className="h-6 w-6 text-gray-400 animate-bounce" />
                        {uploading ? (
                          <span className="text-orange-500 font-bold">Uploading file...</span>
                        ) : (
                          <span>Click or drag image file here to upload</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Image Preview Box */}
                  <div className="w-full sm:w-40 h-28 border border-gray-200 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center relative shrink-0">
                    {image ? (
                      <>
                        <img 
                          src={image.startsWith('http') || image.startsWith('/') ? image : `/api/${image}`} 
                          alt="Preview" 
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setImage('')}
                          className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black transition text-xs cursor-pointer"
                        >
                          <FaXmark />
                        </button>
                      </>
                    ) : (
                      <div className="text-gray-400 text-xs flex flex-col items-center gap-1.5 p-2 text-center">
                        <FaImage className="h-5 w-5" />
                        <span>Preview Frame</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3 border-t border-gray-150 pt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || uploading}
                  className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg transition shadow-lg shadow-orange-500/20 disabled:opacity-50 cursor-pointer flex items-center gap-2"
                >
                  {submitting ? 'Saving...' : editingPost ? 'Update Post' : 'Publish Post'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminPosts;
