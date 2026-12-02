import axios from "axios";

const API = axios.create({ baseURL: "/api" });

export async function getPopularProducts(limit = 10, timeFrame = 30) {
  const res = await API.get(
    `/recommendations/popular?limit=${limit}&timeFrame=${timeFrame}`,
  );
  return res.data;
}

export async function getTrendingProducts(limit = 10) {
  const res = await API.get(`/recommendations/trending?limit=${limit}`);
  return res.data;
}

export async function getBestSellers(limit = 10) {
  const res = await API.get(`/recommendations/best-sellers?limit=${limit}`);
  return res.data;
}
