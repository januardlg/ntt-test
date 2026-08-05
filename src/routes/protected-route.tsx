import { Navigate } from "react-router";
import { useAuthStore } from "../store/authStore";

export const ProtectedRoute = ({ children }: { children: any }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};
