const clean = (value: string | undefined, fallback: string) => {
  const path = (value ?? "").trim();
  return /^(\/[a-z0-9-]+)+$/i.test(path) ? path : fallback;
};

export const ADMIN_LOGIN_PATH = clean(import.meta.env.VITE_ADMIN_LOGIN_PATH, "/admin/login");
export const ADMIN_RESET_PATH = `${ADMIN_LOGIN_PATH}/reset-password`;
// With a secret address, visitors who aren't signed in see an ordinary 404 page
export const HIDE_ADMIN = ADMIN_LOGIN_PATH !== "/admin/login";