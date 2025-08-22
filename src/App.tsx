import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import TeachersPage from './pages/TeachersPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import './App.css';

function App() {
  return (
    <Router>
      <div className="container">
        {/* MainLayout sẽ bọc ngoài tất cả các trang có layout chung */}
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Các route được bảo vệ nằm bên trong MainLayout */}
            <Route element={<ProtectedRoute />}>
              <Route path="/teachers" element={<TeachersPage />} />
              {/* Thêm các trang cần bảo vệ khác vào đây */}
            </Route>
            
            <Route path="/" element={<LoginPage />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;