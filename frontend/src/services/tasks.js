// Base API URL
const BASE = import.meta.env.VITE_API_URL + "/tasks";

// Simple HTTP helper
async function http(method, path = "", body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = json?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return json; // expect { data: ... }
}

// Task API functions
export const getAllTasks = () => http("GET");
export const createTask = (payload) => http("POST", "", payload);
export const updateTask = (id, payload) => http("PUT", `/${id}`, payload);
export const deleteTask = (id) => http("DELETE", `/${id}`);
export const toggleTask = (id) => http("PATCH", `/${id}/toggle`);
