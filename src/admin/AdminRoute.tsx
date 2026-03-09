import { Navigate, useLocation } from "react-router-dom";
import { isAdminLoggedIn } from "./adminAuth";

export default function AdminRoute({ children }: { children: JSX.Element }) {
  const location = useLocation();

  // allow admin pages if logged in
  if (isAdminLoggedIn()) return children;

  // otherwise go login, and keep where user wanted to go
  return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
}