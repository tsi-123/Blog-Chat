
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Tech from './pages/Tech';
import Science from './pages/Science';
import Life from './pages/Life';
import Entertaiment from './pages/Entertaiment';
import Games from './pages/Games';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

// Admin imports
import AdminLayout from './admin/AdminLayout';
import AdminProtectedRoute from './admin/components/AdminProtectedRoute';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminPosts from './admin/pages/AdminPosts';
import AdminCategories from './admin/pages/AdminCategories';

const router = createBrowserRouter([
  {
    path: "/",
    element:<App/>,
    children:[
      {
       path:"/Tech",
       element:<Tech/>,
      },
      {
       path:"/Science",
       element:<Science/>,
      },
      {
       path:"/Life",
       element:<Life/>,
      },
      {
       path:"/Games",
       element:<Games/>,
      },
      {
       path:"/Entertaiment",
       element:<Entertaiment/>,
      },
      {
       path:"/Home",
       element:<Home/>,
      }
   ]
  },
  {
    path: "/Login",
    element: <Login />,
  },
  {
    path: "/Register",
    element: <Register />,
  },
  {
    path: "/Profile",
    element: (
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin",
    element: (
      <AdminProtectedRoute>
        <AdminLayout />
      </AdminProtectedRoute>
    ),
    children: [
      {
        path: "",
        element: <AdminDashboard />,
      },
      {
        path: "posts",
        element: <AdminPosts />,
      },
      {
        path: "categories",
        element: <AdminCategories />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
