import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
    const { token } = useAuth();

    if (!token) {
        // Nếu không có token, chuyển hướng về trang đăng nhập
        return <Navigate to="/login" replace />;
    }

    // Nếu có token, hiển thị component con (ví dụ: TeachersPage)
    return <Outlet />;
};

export default ProtectedRoute;