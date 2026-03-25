import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import PostDetail from './pages/PostDetail';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import SearchResults from './pages/SearchResults';

function Private({ children }) { const { user, loading } = useAuth(); if (loading) return null; return user ? children : <Navigate to="/login" />; }
function AdminRoute({ children }) { const { user, loading } = useAuth(); if (loading) return null; if (!user) return <Navigate to="/login" />; if (user.role !== 'admin') return <Navigate to="/" />; return children; }

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
          <Navbar />
          <div style={{ flex:1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/post/:slug" element={<PostDetail />} />
              <Route path="/profile/:username" element={<Profile />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/create" element={<Private><CreatePost /></Private>} />
              <Route path="/edit/:id" element={<Private><EditPost /></Private>} />
              <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            </Routes>
          </div>
          <Footer />
        </div>
        <ToastContainer position="top-right" autoClose={3000} toastStyle={{ background:'var(--bg-3)', color:'var(--t-1)', border:'1px solid var(--line)', borderRadius:'var(--r-md)', fontSize:14 }} />
      </BrowserRouter>
    </AuthProvider>
  );
}
export default App;
