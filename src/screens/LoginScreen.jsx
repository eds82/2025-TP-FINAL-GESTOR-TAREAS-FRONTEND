import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

// Componente principal de Login
const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // NUEVO: Hook para verificar si venimos de una redirección con error (401)
  useEffect(() => {
    if (location.state?.error) { // Si existe un error en el estado de navegación
      setError(location.state.error);

      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]); // Se ejecuta cuando la ubicación cambia

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await authService.login(email, password);
      // Si tiene éxito, redirige a la vista de tareas
      navigate('/tasks');

    } catch (err) {
      // Manejo de errores desde authService
      const errorMessage = err.message || 'Error al conectar. Credenciales inválidas.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Este es el contenido que debe verse. 
    
    <div className="login-container">
      <h1>Iniciar Sesión (¡Verificación visual!)</h1>
      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Cargando...' : 'Acceder'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <p>¿No tienes cuenta? <span onClick={() => navigate('/register')} style={{ cursor: 'pointer' }}>Regístrate aquí</span></p>
    </div>
  );
};

export default LoginScreen;