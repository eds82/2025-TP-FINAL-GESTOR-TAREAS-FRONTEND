import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import taskService from '../services/taskService';
import authService from '../services/authService';

const TaskDashboardScreen = () => {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Estados para el formulario de Creación
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');
    const [newTaskCategory, setNewTaskCategory] = useState('');

    // NUEVO ESTADO PARA LA EDICIÓN
    const [editingTask, setEditingTask] = useState(null);

    // Obtener los datos del usuario directamente
    const userName = authService.getUserName();
    const userEmail = authService.getUserEmail();

    const navigate = useNavigate();

    // Función auxiliar para manejar errores de la API (401, 500, etc.)
    const handleApiError = (err) => {

        if (err.response && err.response.status === 401) {
            const message = 'Tu sesión ha expirado. Por favor, inicia sesión de nuevo.';
            // Limpiamos el token local y y redirigimos, pasando el mensaje en el 'state'
            authService.logout();
            navigate('/login', { state: { error: message } });
            return message;  // Devolvemos el mensaje para que TaskDashboard lo muestre brevemente
        }

        //Manejo de Errores de Validación (ej. Categoría inválida 500/400)
        const apiMessage = err.response?.data?.message;
        return apiMessage || 'Error desconocido al comunicarse con el servidor.';
    };

    // Función principal para OBTENER TAREAS
    const fetchTasks = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await taskService.getTasks();
            setTasks(data || []);
        } catch (err) {

            const errorMessage = handleApiError(err)
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Lógica para ELIMINAR TAREA
    const handleDelete = async (taskId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
            try {
                await taskService.deleteTask(taskId);

                fetchTasks();
            } catch (err) {
                const errorMessage = handleApiError(err);
                setError(errorMessage);
            }
        }
    };

    // Lógica para CREAR TAREA
    const handleCreate = async (e) => {
        e.preventDefault();

        if (!newTaskTitle || !newTaskCategory) {
            setError("Título y Categoría son obligatorios.");
            return;
        }

        const newTaskData = {
            title: newTaskTitle,
            description: newTaskDescription,
            category: newTaskCategory,
        };

        try {
            await taskService.createTask(newTaskData);

            // Limpiar formulario y recargar lista
            setNewTaskTitle('');
            setNewTaskDescription('');
            setNewTaskCategory('');
            fetchTasks();
            setError(null);
        } catch (err) {
            // Aquí capturamos errores de validación del Backend, ej. categoría inválida
            const errorMessage = handleApiError(err);
            setError(errorMessage);
        }
    };

    // Lógica de Logout
    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    // INICIAR EDICIÓN (ANTES DE LA ACTUALIZACIÓN)
    const handleEdit = (task) => {
        setEditingTask(task);
    };

    // GUARDAR CAMBIOS (UPDATE)
    const handleUpdate = async (e) => {
        e.preventDefault();
        setError(null);

        if (!editingTask || !editingTask._id) return;

        try {
            const updatedData = {
                title: editingTask.title,
                description: editingTask.description,
                category: editingTask.category,
            };
            await taskService.updateTask(editingTask._id, updatedData);
            setEditingTask(null);
            fetchTasks();
        } catch (err) {
            // Captura el error de validación o 401
            const errorMessage = handleApiError(err);
            setError(errorMessage);
        }
    };

    if (isLoading) {
        return <div className="dashboard-container">Cargando tareas...</div>;
    }

    return (
        <div className="dashboard-container">


            <div className="user-info-bar">
                {/* Si el nombre no existe aún (ej. no se ha logueado de nuevo), usa un placeholder */}
                <p>Bienvenido, <strong>{userName || 'Usuario'}</strong> ({userEmail || 'Correo no encontrado'})</p>

                <button
                    onClick={() => {
                        authService.logout();
                        navigate('/login');
                    }}

                    style={{ backgroundColor: '#dc3545', color: 'white', padding: '8px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Cerrar Sesión
                </button>
            </div>
            <h1>Gestor de Tareas</h1>

            {error && <p style={{ color: 'red', marginTop: '10px' }}>Error: {error}</p>}

            {/* Formulario de Creación */}
            <h2>Crear Nueva Tarea</h2>
            <form onSubmit={handleCreate} className="create-form">
                <input
                    type="text"
                    placeholder="Título de la Tarea (Requerido)"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Descripción (Opcional)"
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                />
                <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value)}
                    required
                >
                    <option value="">Selecciona Categoría</option>
                    {/*  IMPORTANTE: Los valores deben coincidir con tu Enum de Mongoose en el Backend  */}
                    <option value="Desarrollo">Desarrollo</option>
                    <option value="Personal">Personal</option>
                    <option value="Hogar">Hogar</option>
                    <option value="Otro">Otro</option>
                </select>
                <button type="submit">Crear Tarea</button>
            </form>

            {/* Lista de Tareas */}
            <h2 style={{ marginTop: '20px' }}>Tus Tareas ({tasks.length})</h2>

            <div className="task-list">
                {Array.isArray(tasks) && tasks.length > 0 ? (
                    tasks.map(task => (
                        <div key={task._id} className="task-item" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
                            {/* --- RENDERIZADO CONDICIONAL: Si esta tarea está siendo editada --- */}
                            {editingTask && editingTask._id === task._id ? (

                                // FORMULARIO DE EDICIÓN
                                <form onSubmit={handleUpdate}>
                                    <input
                                        type="text"
                                        value={editingTask.title}
                                        onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                                        required
                                    />
                                    <input
                                        type="text"
                                        value={editingTask.description}
                                        onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                                    />
                                    <select
                                        value={editingTask.category}
                                        onChange={(e) => setEditingTask({ ...editingTask, category: e.target.value })}
                                        required
                                    >
                                        <option value="Desarrollo">Desarrollo</option>
                                        <option value="Personal">Personal</option>
                                        <option value="Hogar">Hogar</option>
                                        <option value="Otro">Otro</option>
                                    </select>

                                    <button type="submit" style={{ backgroundColor: 'green', color: 'white', marginRight: '5px' }}>
                                        Guardar Cambios
                                    </button>
                                    <button type="button" onClick={() => setEditingTask(null)}>
                                        Cancelar
                                    </button>
                                </form>

                            ) : (

                                <>
                                    <h3>{task.title} ({task.category})</h3>
                                    <p>{task.description}</p>
                                    {/* Botones de Acción */}
                                    <button
                                        onClick={() => handleDelete(task._id)}
                                        style={{ backgroundColor: 'red', color: 'white', marginRight: '5px' }}
                                    >
                                        Eliminar
                                    </button>


                                    <button
                                        onClick={() => handleEdit(task)} 
                                        style={{ backgroundColor: 'blue', color: 'white' }}
                                    >
                                        Editar
                                    </button>
                                </>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No hay tareas registradas.</p>
                )}
            </div>

            <hr style={{ margin: '30px 0' }} />
            <button onClick={handleLogout}>Cerrar Sesión</button>
        </div>
    );
};

export default TaskDashboardScreen;