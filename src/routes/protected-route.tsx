import { Navigate } from "react-router";
import { useAuthStore } from "../store/authStore";
import Layout from "../components/layout/layout";

export const ProtectedRoute = ({ children }: { children: any }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Layout>{children}</Layout>
    </>
  );
};
