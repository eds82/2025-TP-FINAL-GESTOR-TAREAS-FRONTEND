import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const RegisterScreen = () => {
    // Necesita los 3 campos que pide el Backend para registrarse
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // Llama a la función register del servicio
            await authService.register(name, email, password);

            // Si el registro es exitoso (código 201 Created)
            alert('¡Registro exitoso! Por favor, inicia sesión.');

            // Redirigimos al Login para que el usuario acceda
            navigate('/login');

        } catch (err) {

            let errorMessage = 'Error al conectar con el servidor.';
            // Verificar la respuesta del servidor (Axios)
            if (err.response) {
                // 409 Conflict (El email ya existe)
                if (err.response.status === 409) {

                    errorMessage = err.response.data.message || "El email ya está registrado. Por favor, inicia sesión.";
                }
                // 400 Bad Request (Errores de validación como password corta)
                else if (err.response.status === 400) {
                    errorMessage = err.response.data.message || "Error en los datos proporcionados.";
                }
                // Cualquier otro error del servidor que tenga un mensaje específico
                else {
                    errorMessage = err.response.data.message || `Error del servidor (código ${err.response.status}).`;
                }
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="register-container">
            <h1>Registrar Nuevo Usuario</h1>
            <form onSubmit={handleSubmit}>

                {/* Campo de Nombre */}
                <input
                    type="text"
                    placeholder="Nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                {/* Campo de Email */}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                {/* Campo de Password */}
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Cargando...' : 'Registrarse'}
                </button>
            </form>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* Enlace a Login */}
            <p>¿Ya tienes cuenta? <span onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>Inicia sesión aquí</span></p>
        </div>
    );
};

export default RegisterScreen;