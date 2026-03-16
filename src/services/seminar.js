import axios from "axios";

const API = "http://127.0.0.1:8000/api/auth";

function authHeader(isMultipart = false) {
  return {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    ...(isMultipart ? { "Content-Type": "multipart/form-data" } : {}),
  };
}

// ── GET seminar dengan pagination ──
export async function getSeminars(page = 1, perPage = 6) {
  const res = await axios.get(`${API}/lesson/get?page=${page}&per_page=${perPage}`, {
    headers: authHeader(),
  });
  return res.data;
}

// ── GET detail seminar ──
export async function getSeminarDetail(id) {
  const res = await axios.get(`${API}/lesson/detail/${id}`, {
    headers: authHeader(),
  });
  return res.data;
}

// ── CREATE seminar ──
export async function createSeminar(data) {
  const res = await axios.post(`${API}/lesson/create`, data, {
    headers: authHeader(true),
  });
  return res.data;
}

// ── UPDATE seminar ──
export async function updateSeminar(id, data) {
  data.append("_method", "PUT");
  const res = await axios.post(`${API}/lesson/update/${id}`, data, {
    headers: authHeader(true),
  });
  return res.data;
}

// ── DELETE seminar ──
export async function deleteSeminar(id) {
  const res = await axios.delete(`${API}/lesson/delete/${id}`, {
    headers: authHeader(),
  });
  return res.data;
}

// ── GET categories ──
export async function getCategories() {
  const res = await axios.get(`${API}/category/get`, {
    headers: authHeader(),
  });
  return res.data;
}
