import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import TeachersPage from './pages/TeachersPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import './App.css';
import TeacherDetailPage from './pages/TeacherDetailPage';
import MyBookingsPage from './pages/MyBookingsPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <div className="container">

        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/teachers" element={<TeachersPage />} />
              <Route path="/teachers/:id" element={<TeacherDetailPage />} />
              <Route path="/my-bookings" element={<MyBookingsPage />} />
            </Route>

            <Route path="/" element={<HomePage  />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;