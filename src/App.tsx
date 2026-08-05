import "./App.css";

import { Routes, Route } from "react-router";
import { DashboardPage } from "./pages/dashboard";
import { ProductsPage } from "./pages/products";
import { LoginPage } from "./pages/login";
import { ProtectedRoute } from "./routes/protected-route";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/product"
        element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
