import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getTasks = (params = {}) => api.get("/tasks", { params });
export const createTask = (taskData) => api.post("/tasks", taskData);
export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;