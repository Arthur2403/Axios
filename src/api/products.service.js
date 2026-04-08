import { apiClient } from "./axios.client";

export const ProductsService = {
  getAll: (params, signal) =>
    apiClient.get("/products", { params, signal }).then(r => r.data),

  getById: (id, signal) =>
    apiClient.get(`/products/${id}`, { signal }).then(r => r.data),

  create: (data) =>
    apiClient.post("/products", data).then(r => r.data),

  update: (id, data) =>
    apiClient.put(`/products/${id}`, data).then(r => r.data),

  delete: (id) =>
    apiClient.delete(`/products/${id}`).then(r => r.data),
};