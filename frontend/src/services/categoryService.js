import axios from "axios";

const API = axios.create({ baseURL: "/api" });

export async function fetchCategories() {
  const res = await API.get("/categories");
  return res.data;
}

export async function createCategory(name, token) {
  const res = await API.post(
    "/categories",
    { name },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return res.data;
}

export async function updateCategory(id, name, token) {
  const res = await API.put(
    `/categories/${id}`,
    { name },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return res.data;
}

export async function deleteCategory(id, token) {
  const res = await API.delete(`/categories/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}
