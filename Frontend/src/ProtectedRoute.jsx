import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  useEffect(() => {
    if (token) {
      console.log("Token found, checking validity...");
      console.log(token);
      axios
        .get("http://localhost:8080/api/check-token", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {})
        .catch((err) => {
          navigate("/");
        });
    }
  }, [token]);

  return children;
};

export default ProtectedRoute;
