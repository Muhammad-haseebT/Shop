import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ProductCard from "./productcard.jsx";
import Login from "./login.jsx";
import Register from "./register.jsx";
import Cart from "./cart.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import ProtectedRoute from "./ProtectedRoute.jsx";
import ProductDetail from "./ProductDetail.jsx";
import Admin from "./admin.jsx";
import ManageCategories from "./ManageCategories.jsx";
import ManageProducts from "./manageproducts.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminRoute from "./adminroute.jsx";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <ProductCard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/productdetail"
            element={
              <ProtectedRoute>
                <ProductDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <Admin />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <ManageCategories />
                </AdminRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <ManageProducts />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </>
  );
}

export default App;
