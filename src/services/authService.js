import http from '../constants/http.js'; 

// 1. Lógica para Iniciar Sesión (Login)
const login = async (email, password) => {
    try {
        // Llama a POST /api/auth/login
        const response = await http.post('/auth/login', { email, password }); 
        
        const { token, user } = response.data;
        
        if (token) {
            localStorage.setItem('userToken', token); 
            
            if (user && user.name && user.email) {
                localStorage.setItem('userName', user.name); 
                localStorage.setItem('userEmail', user.email); 
            }
        }

        return response.data;

    } catch (error) {
        // Manejo de errores específicos de tu Backend
        throw error.response?.data?.message || 'Error de conexión o credenciales inválidas.';
    }
};

// Lógica para Registrar Usuario (Register)
const register = async (name, email, password) => {
    // Llama a POST /api/auth/register
    return http.post('/auth/register', { name, email, password }); 
};

// Lógica para Cerrar Sesión
const logout = () => {
    // Simplemente elimina el token del almacenamiento local
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
};


const getUserName = () => {
    return localStorage.getItem('userName');
};

const getUserEmail = () => {
    return localStorage.getItem('userEmail');
};

export default {
    login,
    register,
    logout,
    getUserName,
    getUserEmail
};