import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const CommentSection = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    // Fetch comments on mount
    fetch('/api/comments')
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.error("Failed to fetch comments:", err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const token = localStorage.getItem('token');
    if (!token) {
      console.error('No token found, user must log in');
      return;
    }

    // Send comment to the backend with auth header
    fetch('/api/comments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ text: comment.trim() })
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to post comment');
        }
        return res.json();
      })
      .then(newComment => {
        setComments([newComment, ...comments]);
        setComment("");
      })
      .catch(err => console.error("Failed to post comment:", err));
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-xl font-semibold mb-4">Leave a Comment</h2>

      {user ? (
        <form onSubmit={handleSubmit}>
          <textarea
            className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
            rows="4"
            placeholder="Write your comment here..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>

          <button
            type="submit"
            className="mt-2 px-5 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition duration-300 cursor-pointer"
          >
            Post Comment
          </button>
        </form>
      ) : (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <p className="text-gray-600 mb-3">You must be logged in to leave a comment.</p>
          <Link to="/Login">
            <button className="bg-orange-500 px-6 py-2 font-semibold text-white rounded hover:bg-orange-600 cursor-pointer transition">
              Log In to Comment
            </button>
          </Link>
        </div>
      )}

      <div className="mt-6">
        <h3 className="text-lg font-medium mb-3">Comments</h3>
        {comments.length === 0 && (
          <p className="text-gray-500">No comments yet.</p>
        )}
        <ul className="space-y-4">
          {comments.map((c) => (
            <li key={c._id || c.id} className="p-3 bg-gray-100 rounded-md text-gray-800">
              {c.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CommentSection;



  
  


