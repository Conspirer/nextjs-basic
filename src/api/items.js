import client from "./client";

export async function fetchItems({ search = "" } = {}) {
  const response = await client.get("/items", {
    params: search ? { search } : {},
  });

  return response.data;
}

export async function createItem(payload) {
  const response = await client.post("/items", payload);
  return response.data;
}

export async function updateItem({ id, ...payload }) {
  const response = await client.put(`/items/${id}`, payload);
  return response.data;
}

export async function deleteItem(id) {
  const response = await client.delete(`/items/${id}`);
  return response.data;
}