// Ruta: FRONTEND1/src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Importa los componentes de Pantalla que creamos
import LoginScreen from './screens/LoginScreen.jsx';
import RegisterScreen from './screens/RegisterScreen.jsx';
import TaskDashboardScreen from './screens/TaskDashboardScreen.jsx';

// Importa el nuevo componente de seguridad
import ProtectedRoute from './components/ProtectedRoute.jsx'; 

const App = () => {
    return (
        <div className="app-main-container">
            <Routes>
                
                {/* RUTAS PÚBLICAS (Sin necesidad de token) */}
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/register" element={<RegisterScreen />} />
                
                {/* RUTA DE REDIRECCIÓN (Redirige la ruta raíz a Login si no hay más rutas) */}
                <Route path="/" element={<LoginScreen />} /> 
                
                {/* RUTA PROTEGIDA (Cumple con el requisito de TPI: Rutas sensibles protegidas por JWT) */}
                <Route element={<ProtectedRoute />}>
                    {/* Todas las rutas anidadas requieren que exista un token válido */}
                    <Route path="/tasks" element={<TaskDashboardScreen />} />
                    {/* Puedes añadir más rutas protegidas aquí, ej: /tasks/new, /profile */}
                </Route>

                {/* Ruta 404 - No Encontrado (Opcional, pero recomendado) */}
                <Route path="*" element={<h1>404: Página no encontrada</h1>} />

            </Routes>
        </div>
    );
};

export default App;
