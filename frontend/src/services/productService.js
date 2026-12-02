import axios from "axios";

const API = axios.create({ baseURL: "/api" });

export async function fetchProducts(params = {}) {
  const res = await API.get("/products", { params });
  return res.data;
}

export async function fetchProduct(id) {
  const res = await API.get(`/products/${id}`);
  return res.data;
}

export async function createProduct(data, token) {
  const res = await API.post("/products", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function updateProduct(id, data, token) {
  const res = await API.patch(`/products/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function deleteProduct(id, token) {
  const res = await API.delete(`/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function uploadImage(file, token) {
  const form = new FormData();
  form.append("image", file);
  const res = await API.post("/products/upload", form, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}
