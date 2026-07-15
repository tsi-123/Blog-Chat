# UnfilteredDK Blog & Admin Panel

A modern, highly performant blog application built with React, Vite, and Tailwind CSS v4 on the frontend, and Node.js, Express, MongoDB, and Mongoose on the backend. This project features a clean, responsive layout for readers and a secure, comprehensive Admin Panel for content management.

## Project Overview

UnfilteredDK is a full-stack blogging system that supports reading posts, commenting, categorizing, and a separate administrative workflow. Admin users can access a dedicated Control Panel dashboard to gain real-time statistics, write/edit/delete articles, manage classification categories, and upload banner/featured images directly.

---

## Features

### Public Website
- **Sleek Banner Showcase:** Hero space displaying a "Big Featured" post and side "Small Featured" posts.
- **Categorized Feeds:** Seamless reading sections grouped by Tech, Life, Games, Science, and Entertainment.
- **Interactive Commenting:** Post comments dynamically on articles.
- **Responsive Layout:** Optimized for all viewport sizes (desktop, tablet, mobile).
- **Authentication:** Public registration and login for reader accounts.

### Admin Panel (Control Panel)
- **Secure Authentication:** JWT-protected dashboard restricted strictly to accounts flagged with `isAdmin: true`.
- **System Statistics:** High-level metrics showing total posts, published articles, drafts count, category count, and registered users.
- **Unified Posts Management:** Full CRUD suite for articles (Title, Description, Category, Image, Date, Status, Featured Type).
- **Interactive Status Toggle:** Publish or unpublish articles directly from the post list.
- **Full Search, Filtering, and Sorting:**
  - Real-time search inside titles or descriptions.
  - Filtering by category and status (Published vs. Draft).
  - Sorting by publish date and alphabetical title name.
- **Integrated Image Uploader:** File picker that streams files to `/api/upload` via `multer` and updates the image preview automatically.
- **Categories CRUD:** Dedicated view to list, create, rename, and delete post categories.

---

## Technologies Used

### Frontend (Client)
- **React (v19)** - Core library.
- **Vite** - High-speed bundler & development server.
- **Tailwind CSS (v4)** - Styling framework with modern features.
- **React Router DOM (v7)** - Client-side page navigation.
- **React Icons** - Premium icon packs (FontAwesome 6).

### Backend (API)
- **Node.js & Express.js** - Server engine and RESTful routing.
- **MongoDB & Mongoose** - Database storage and schema modeling.
- **JSON Web Token (JWT)** - Stateless route protection.
- **BcryptJS** - Administrative credential hashing.
- **Multer** - Multipart file storage and validation for upload.

---

## Folder Structure

```
BlogChat/
├── backend/
│   ├── config/             # DB connectivity config
│   ├── controllers/        # Express handlers (auth, post, category, admin)
│   ├── middleware/         # Auth guarding (protect, admin) & error handlers
│   ├── models/             # Mongoose schemas (User, Post, Category, Comment)
│   ├── routes/             # REST endpoints configuration
│   ├── uploads/            # Static image directory
│   ├── utils/              # Token generators and seed script
│   ├── .env                # Server configuration variables
│   ├── server.js           # Server startup file
│   └── package.json
└── my-blog/
    ├── public/             # Static frontend resources
    ├── src/
    │   ├── admin/          # Admin Panel module
    │   │   ├── components/ # Protected route guard, sidebar layouts
    │   │   ├── pages/      # Dashboard, Posts management, Categories, Admin Login
    │   │   └── AdminLayout.jsx
    │   ├── components/     # Public navbar, comment sections, blog cards
    │   ├── context/        # Auth state context
    │   ├── pages/          # Public category feeds (Tech, Life, etc.), user login/register
    │   ├── App.jsx         # App shell & public posts grid
    │   ├── main.jsx        # App routing & providers entry point
    │   └── index.css
    ├── vite.config.js      # Proxy settings & tailwind config
    └── package.json
```

---

## Installation Steps

### Prerequisites
- Node.js installed (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas connection string

### 1. Clone & Set Up Backend
Navigate to the `backend` folder:
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Create a file named `.env` in the `backend` folder and add:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/blogchat
JWT_SECRET=super_secret_key_123_dk_blog
```

### 3. Run Database Seeding
Populate the database with initial posts and create the default admin user:
```bash
npm run seed
```
> **Default Admin Account:**
> - **Email:** `admin@blog.com`
> - **Password:** `admin123`

### 4. Set Up Frontend
Navigate to the `my-blog` folder:
```bash
cd ../my-blog
npm install
```

---

## Running the Project

### Start Backend
In the `backend` folder, run:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

### Start Frontend
In the `my-blog` folder, run:
```bash
npm run dev
```
The client app will launch on `http://localhost:5173`. Any API calls to `/api` are automatically proxied to the backend.

---

## Available API Endpoints

### Authentication
- `POST /api/auth/register` - Create a new user account.
- `POST /api/auth/login` - Sign in to get a JWT.
- `GET /api/auth/profile` - Retrieve current user profile (requires token).

### Public Posts & Comments
- `GET /api/posts` - Fetch published posts (optionally filter by `category` or `featuredType`).
- `GET /api/posts/:id` - Fetch single post detail.
- `GET /api/comments` - Retrieve all blog comments.
- `POST /api/comments` - Post a comment.

### Category Management (Admin-only writes)
- `GET /api/categories` - Fetch all categories (Public).
- `POST /api/categories` - Add a category (Admin-only).
- `PUT /api/categories/:id` - Update category name (Admin-only).
- `DELETE /api/categories/:id` - Delete category (Admin-only).

### Admin Tools (Admin-only)
- `GET /api/admin/stats` - Fetch post counts, categories, and users count.
- `GET /api/admin/posts` - Fetch all posts (including drafts) with search, filter, and sort query params.
- `POST /api/posts` - Add a post.
- `PUT /api/posts/:id` - Update a post (e.g., status, featured status).
- `DELETE /api/posts/:id` - Permanently remove a post.
- `POST /api/upload` - Upload an image file (returns relative URL `/uploads/filename`).

---

## Authentication Flow

```mermaid
sequenceDiagram
    participant User as Admin Client
    participant Auth as Backend Auth
    participant API as Protected Endpoint
    
    User->>Auth: POST /api/auth/login (credentials)
    Auth-->>User: Returns token (JWT) + user details (isAdmin: true)
    Note over User: Token stored in LocalStorage
    User->>API: GET /api/admin/stats (Authorization: Bearer <token>)
    Note over API: protect & admin middlewares run
    API-->>User: Success (Return Dashboard Stats JSON)
```

1. **Login:** Admin submits email/password to `/api/auth/login`. Server signs a JWT with user ID.
2. **Access Control:** The client stores the JWT in `localStorage` under key `token`.
3. **Guard Middlewares:**
   - `protect`: Verifies the token signature, extracts the user ID, and retrieves user profile (excluding password) from MongoDB.
   - `admin`: Assures `req.user.isAdmin === true`. If false, returns `403 Forbidden`.

---

## Future Improvements

1. **Rich Text Editing:** Add a WYSIWYG editor (such as Quill or TinyMCE) to the dashboard post editor for rich post content.
2. **Interactive Analytics Graphs:** Integrate Chart.js or Recharts to visualize comment volume, user signups, and category weight.
3. **Advanced Role Hierarchy:** Implement multiple admin roles (Editor, Moderator, SuperAdmin) for scaled authorship.
4. **Cloudinary/S3 Uploads:** Switch static file uploading to an cloud service provider for production deployment.
