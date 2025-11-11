import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Institutes from './pages/Institutes';
import InstituteDetail from './pages/InstituteDetail';
import UserDashboard from './pages/UserDashboard';
import InstituteDashboard from './pages/InstituteDashboard';
import AdminDashboard from './pages/AdminDashboard';
import UserReviews from './pages/UserReviews';
import UserEnquiries from './pages/UserEnquiries';
import UserFavorites from './pages/UserFavorites';
import CompareInstitutes from './pages/CompareInstitutes';
import UserProfile from './pages/UserProfile';
import SearchPage from './pages/SearchPage';

// Styles
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/institutes" element={<Institutes />} />
              <Route path="/institute/:id" element={<InstituteDetail />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/compare" element={<CompareInstitutes />} />

              {/* User Routes */}
              <Route path="/user/dashboard" element={
                <ProtectedRoute><UserDashboard /></ProtectedRoute>
              } />
              <Route path="/user/reviews" element={
                <ProtectedRoute><UserReviews /></ProtectedRoute>
              } />
              <Route path="/user/enquiries" element={
                <ProtectedRoute><UserEnquiries /></ProtectedRoute>
              } />
              <Route path="/user/favorites" element={
                <ProtectedRoute><UserFavorites /></ProtectedRoute>
              } />
              <Route path="/user/profile" element={
                <ProtectedRoute><UserProfile /></ProtectedRoute>
              } />

              {/* Institute Routes */}
              <Route path="/institute/dashboard/*" element={
                <ProtectedRoute role="institute"><InstituteDashboard /></ProtectedRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin/dashboard/*" element={
                <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
          <ToastContainer position="top-right" autoClose={5000} />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
