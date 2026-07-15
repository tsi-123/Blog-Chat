import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const posts = [
  // Regular Blog Posts
  {
    title: "15 Heart-Healthy Snacks for Weight Loss",
    description: "These snacks are not only healthy and delicious, they also include at least 3 grams of fiber per serving from ingredients like fruits, whole grains, legumes and nuts...",
    date: "2025-07-15",
    image: "images/post1.jpg",
    category: "Life",
    featuredType: "none"
  },
  {
    title: "Gemini API-Simple integration",
    description: "Build with the latest models from google deep mind. Quickly integrate AI models with a gemini API key.",
    date: "2025-04-14",
    image: "images/post2.jpg",
    category: "Tech",
    featuredType: "none"
  },
  {
    title: "Is it a good time to be a Software Engineer?",
    description: "AI maybe rewriting rules of software development, but it hasn't erased the thrill of being a programmer.",
    date: "2025-09-14",
    image: "images/post3.jpg",
    category: "Tech",
    featuredType: "none"
  },
  {
    title: "The best AI tools you can use Right Now",
    description: "Cursor and Claude Code are among the options worth your time. AI-powered tools are rapidly evolving.",
    date: "2025-09-14",
    image: "images/post4.jpg",
    category: "Tech",
    featuredType: "none"
  },
  // Big Featured Post
  {
    title: "Spotify’s AI songs from dead artists spark fresh outrage over exploitation",
    description: "Is AI crossing the line?",
    date: "2026-07-10",
    image: "/Img/rocket.jpg",
    category: "Deep Tech",
    featuredType: "big"
  },
  // Small Featured Posts
  {
    title: "Germany snaps up 90% of Europe’s record defence tech funding",
    description: "Ecosystems record defence tech funding in Europe.",
    date: "2026-07-09",
    image: "/Img/doctor.jpg",
    category: "Ecosystems",
    featuredType: "small"
  },
  {
    title: "Denmark taps Microsoft to build world’s most powerful AI data center",
    description: "Microsoft partnership to build the AI infrastructure.",
    date: "2026-07-08",
    image: "/Img/ship.jpg",
    category: "Deep Tech",
    featuredType: "small"
  }
];

const seedData = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Connected to MongoDB for seeding: ${conn.connection.host}`);

    // Clear existing data
    await Post.deleteMany({});
    await Comment.deleteMany({});
    await User.deleteMany({});
    console.log('Database cleared!');

    // Seed default Admin user
    await User.create({
      username: 'admin',
      email: 'admin@blog.com',
      password: 'admin123',
      isAdmin: true,
    });
    console.log('Admin user seeded successfully!');

    // Insert new posts
    await Post.insertMany(posts);
    console.log('Database seeded successfully with posts!');

    process.exit(0);
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
