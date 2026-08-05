import { Navigate } from "react-router";

export const ProtectedRoute = ({ children }: { children: any }) => {
  const token = "";

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
};
