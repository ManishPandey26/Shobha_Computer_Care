import axios from "axios";

const API = axios.create({ baseURL: "/api" });

// ✅ Search products with ranking
export async function searchProducts(query, filters = {}) {
  const { category, minPrice, maxPrice, sort, page = 1, limit = 20 } = filters;

  let url = `/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`;

  if (category && category !== "all") {
    url += `&category=${encodeURIComponent(category)}`;
  }
  if (minPrice) url += `&minPrice=${minPrice}`;
  if (maxPrice) url += `&maxPrice=${maxPrice}`;
  if (sort) url += `&sort=${sort}`;

  const res = await API.get(url);
  return res.data;
}

// ✅ Get search suggestions (autocomplete)
export async function getSearchSuggestions(query, limit = 10) {
  if (!query || query.length < 2) {
    return { success: true, data: [] };
  }
  const res = await API.get(
    `/search/suggestions?q=${encodeURIComponent(query)}&limit=${limit}`,
  );
  return res.data;
}
