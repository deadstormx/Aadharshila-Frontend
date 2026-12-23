import { ADMIN_LOGIN_PATH } from "../config/adminPaths";

export async function api(path: string, options: RequestInit = {}) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api${path}`, {
    ...options,
    credentials: "include",
   headers: options.body instanceof FormData ? undefined : { "Content-Type": "application/json" },
  });

  if (res.status === 401 && path !== "/auth/login") {
    window.localStorage.removeItem("aadharshila-demo-admin-auth");
    window.location.assign(ADMIN_LOGIN_PATH);
  }
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? "Request failed");
  return res.json();
}