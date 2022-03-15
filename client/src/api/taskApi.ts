import axios from "axios";
const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
export const fetchTasks = async () => (await axios.get(`${BASE}/tasks`)).data;
export const createTask = async (task: object) => (await axios.post(`${BASE}/tasks`, task)).data;
export const updateTask = async (id: number, updates: object) => (await axios.put(`${BASE}/tasks/${id}`, updates)).data;
export const deleteTask = async (id: number) => { await axios.delete(`${BASE}/tasks/${id}`); };
