
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({
  allowedRoles = [],
  tokenKey = "adminToken",
  userKey = "authUser",
  loginPath = "/admin/login"
}) {
  const token = sessionStorage.getItem(tokenKey);
  const storedUser = sessionStorage.getItem(userKey);

  if (!token || !storedUser) {
    return <Navigate to={loginPath} replace />;
  }

  let user;

  try {
    user = JSON.parse(storedUser);
  } catch {
    sessionStorage.removeItem(tokenKey);
    sessionStorage.removeItem(userKey);

    return <Navigate to={loginPath} replace />;
  }

  if (!user?.role) {
    sessionStorage.removeItem(tokenKey);
    sessionStorage.removeItem(userKey);

    return <Navigate to={loginPath} replace />;
  }

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
