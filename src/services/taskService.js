import http from '../constants/http.js'; 

// OBTENER todas las tareas (Read - GET /tasks)
const getTasks = async () => {
    const response = await http.get('/tasks'); 
    return response.data; // Devuelve el array de tareas
};

// CREAR una nueva tarea (Create - POST /tasks)
const createTask = async (taskData) => {
    const response = await http.post('/tasks', taskData);
    return response.data;
};

// ACTUALIZAR una tarea (Update - PUT /tasks/:id)
const updateTask = async (taskId, taskData) => {
    // Usamos el ID en la URL
    const response = await http.put(`/tasks/${taskId}`, taskData);
    return response.data;
};

// ELIMINAR una tarea (Delete - DELETE /tasks/:id)
const deleteTask = async (taskId) => {
    // Usamos el ID en la URL
    const response = await http.delete(`/tasks/${taskId}`);
    return response.data;
};

export default {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};