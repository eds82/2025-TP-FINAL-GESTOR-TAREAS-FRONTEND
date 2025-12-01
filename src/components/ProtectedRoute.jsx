import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    // Verifica si el Token JWT existe en localStorage
    const isAuthenticated = localStorage.getItem('userToken');

    // Si el usuario está autenticado, renderiza la ruta anidada (<Outlet> = TaskDashboardScreen)
    if (isAuthenticated) {
        return <Outlet />;
    }

    // Si no hay token, redirige al usuario al login
    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;