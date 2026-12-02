import axios from "axios";

const API = axios.create({ baseURL: "/api" });

// ✅ Get frequently bought together products
export async function getFrequentlyBoughtTogether(
  minSupport = 0.02,
  minConfidence = 0.5,
  limit = 100,
) {
  const res = await API.get(
    `/apriori/frequently-bought-together?minSupport=${minSupport}&minConfidence=${minConfidence}&limit=${limit}`,
  );
  return res.data;
}

// ✅ Get recommendations for a specific product
export async function getProductRecommendations(productId, limit = 5) {
  const res = await API.get(`/apriori/product/${productId}?limit=${limit}`);
  return res.data;
}
