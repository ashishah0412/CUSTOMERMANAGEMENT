const API = import.meta.env.VITE_API_URL;

export const getCustomers = async () =>
  fetch(`${API}/customers`).then(r => r.json());

export const createCustomer = async (data) =>
  fetch(`${API}/customers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const updateCustomer = async (id, data) =>
  fetch(`${API}/customers/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const deleteCustomer = async (id) =>
  fetch(`${API}/customers/${id}`, { method: "DELETE" });
