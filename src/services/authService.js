import { apiFetch } from "./api";

export function register(userData) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}

export function login(credentials) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export async function getCurrentUser() {
  const data = await apiFetch("/auth/me");

  return data.user;
}

export function logout() {
  return apiFetch("/auth/logout", {
    method: "POST",
  });
}
