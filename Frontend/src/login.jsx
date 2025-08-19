import React, { useState, useEffect, use } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { Link, Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Login() {
  const [username, setUsername] = useState("ali");
  const [password, setPassword] = useState("ali");
  const token = localStorage.getItem("token");

  const navigate = useNavigate();
  // useEffect(() => {
  //   if (token) {
  //     console.log("Token found, checking validity...");
  //     console.log(token);
  //     axios
  //       .get("http://localhost:8080/api/check-token", {
  //         headers: { Authorization: `Bearer ${token}` },
  //       })
  //       .then((res) => {
  //         navigate("/home");
  //       })
  //       .catch((err) => {
  //         localStorage.removeItem("token");
  //         navigate("/");
  //       });
  //   }
  // }, [token]);
  // useEffect(() => {
  //   const sessionExpiry = Number(localStorage.getItem("session"));

  //   if (sessionExpiry && Date.now() < sessionExpiry) {
  //     navigate("/home");
  //   } else {
  //     // Session expired or not set, login page
  //     localStorage.removeItem("token");
  //     localStorage.removeItem("role");
  //     localStorage.removeItem("username");
  //     localStorage.removeItem("session");
  //     navigate("/");
  //   }
  // }, [navigate]);

  function log() {
    axios
      .post(
        "http://localhost:8080/api/login",
        { username, password },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      .then((res) => {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        localStorage.setItem("username", username);

        if (res.data.role === "Admin") {
          navigate("/admin");
        } else if (res.data.role === "User") {
          navigate("/home");
          alert("Login successful");
        }
      })
      .catch(() => alert("Invalid credentials"));
  }

  return (
    <>
      <div className="container mt-5 border border-primary p-3 rounded ">
        <h1 className="text-center mb-4">Login</h1>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            className="form-control"
          />
        </div>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Password"
            className="form-control"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>
        <br></br>
        <button
          className="btn btn-outline-success mb-3 rounded-pill"
          onClick={log}
        >
          Login
          <i className="ms-2 bi bi-arrow-right"></i>
        </button>
        <p>
          already have and account <Link to="/register">signup</Link>
        </p>
      </div>
    </>
  );
}
export default Login;
