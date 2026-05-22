import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoutes = () => {
    const role = localStorage.getItem('userRole');
    const token = localStorage.getItem('token');


    return (token && role === 'admin') ? <Outlet /> : <Navigate to="/" replace />;
}
export default PrivateRoutes