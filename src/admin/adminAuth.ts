const ADMIN_KEY = "bookshop_admin_logged_in_v1";

export const ADMIN_EMAIL = "admin@bookshop.com";
export const ADMIN_PASS = "123456";

export function isAdminLoggedIn() {
  return localStorage.getItem(ADMIN_KEY) === "true";
}

export function adminLogin(email: string, pass: string) {
  const ok = email === ADMIN_EMAIL && pass === ADMIN_PASS;
  if (ok) localStorage.setItem(ADMIN_KEY, "true");
  return ok;
}

export function adminLogout() {
  localStorage.removeItem(ADMIN_KEY);
}