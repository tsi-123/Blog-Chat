
import { useEffect, useState } from 'react';
import BlogPost from './components/BlogPost';
import './App.css';
import { Outlet } from "react-router-dom";
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx'
import CommentSection from './components/CommentSection.jsx';


function App() {
  const [posts, setPosts] = useState([]);
  const [featuredPost, setFeaturedPost] = useState(null);
  const [smallFeatured, setSmallFeatured] = useState([]);

  useEffect(() => {
    // Fetch regular posts
    fetch('/api/posts?featuredType=none')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setPosts(sorted);
      })
      .catch(err => console.error("Failed to fetch blog posts:", err));

    // Fetch big featured post
    fetch('/api/posts?featuredType=big')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setFeaturedPost(data[0]);
        }
      })
      .catch(err => console.error("Failed to fetch featured post:", err));

    // Fetch small featured posts
    fetch('/api/posts?featuredType=small')
      .then(res => res.json())
      .then(data => {
        setSmallFeatured(data);
      })
      .catch(err => console.error("Failed to fetch small featured posts:", err));
  }, []);

  return (
    <>
    <Navbar/>
    <div className="text-yellow-800">
    <Outlet/>
    </div>


    <div className="p-6 bg-gray-100 min-h-screen font-sans">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Big Featured Post */}
        {featuredPost ? (
          <div className="md:col-span-2 bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="w-full h-100 object-cover"
            />
            <div className="p-6">
              <p className="uppercase text-sm text-green-600 mb-2">{featuredPost.category}</p>
              <h2 className="text-2xl font-bold leading-tight mb-2">
                {featuredPost.title}
              </h2>
              <p className="text-sm text-gray-600">{featuredPost.description}</p>
            </div>
          </div>
        ) : (
          <div className="md:col-span-2 bg-white rounded-lg p-6 shadow-lg flex items-center justify-center">
            <p className="text-gray-500">Loading featured post...</p>
          </div>
        )}

        {/* Right-side smaller posts */}
        <div className="flex flex-col gap-6">
          {smallFeatured.length === 0 ? (
            <div className="bg-white rounded-lg p-6 shadow-md flex items-center justify-center flex-grow">
              <p className="text-gray-500">Loading side posts...</p>
            </div>
          ) : (
            smallFeatured.map(post => (
              <div key={post._id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <p className="uppercase text-sm text-gray-500 mb-1">{post.category}</p>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {post.title}
                  </h3>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  
    <div>
      <h1 className="text-3xl bg-gray-100 p-6 font-bold mb-1">LATEST NEWS</h1>
    </div>
    <div className="min-h-screen min-w-screen bg-gray-100 p-5">
      
      <main className="max-w-5xl   mt-5  text-left px-4">
        {posts.length === 0 ? (
          <p className=" text-gray-500">Loading blog posts...</p>
        ) : (
          posts.map(post => (
            <BlogPost
              key={post._id || post.id}
              title={post.title}
              description={post.description}
              date={post.date ? new Date(post.date).toISOString().split('T')[0] : ''}
              image={post.image}
            />
          ))
        )}
      </main>
    </div>


    <div className="bg-gray-50 min-h-screen p-4">
      {/* your blog content here */}
      
      <CommentSection />
    </div>
 
    </>
  );
}
export default App;



 