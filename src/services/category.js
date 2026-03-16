import axios from "axios";

const API = "http://127.0.0.1:8000/api/auth";

function authHeader() {
  return { Authorization: `Bearer ${localStorage.getItem("token")}` };
}

export async function getCategories() {
  const res = await axios.get(`${API}/category/get`, { headers: authHeader() });
  return res.data;
}

export async function createCategory(data) {
  const res = await axios.post(`${API}/category/create`, data, { headers: authHeader() });
  return res.data;
}

export async function updateCategory(id, data) {
  const res = await axios.put(`${API}/category/update/${id}`, data, { headers: authHeader() });
  return res.data;
}

export async function deleteCategory(id) {
  const res = await axios.delete(`${API}/category/delete/${id}`, { headers: authHeader() });
  return res.data;
}
