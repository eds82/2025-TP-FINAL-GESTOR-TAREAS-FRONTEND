import axios from 'axios';

// Obtener la URL del archivo .env
const API_URL = import.meta.env.VITE_API_URL; 

const http = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// INTERCEPTOR: Inserta el Token Bearer a todas las peticiones
http.interceptors.request.use(
    (config) => {
        // El token debe haber sido guardado previamente en el Login
        const token = localStorage.getItem('userToken'); 

        if (token) {
        // Formato exigido por el middleware 'protect' del Backend
            config.headers.Authorization = `Bearer ${token}`; 
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default http;