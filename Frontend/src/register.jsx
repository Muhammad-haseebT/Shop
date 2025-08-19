import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <div className="container mt-5 border border-primary p-3 rounded">
        <h1 className="text-center mb-4">Register</h1>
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
            type="password"
            placeholder="Password"
            className="form-control"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>

        <br></br>
        <button
          className="btn btn-success mb-3"
          onClick={() => {
            if (!username || !password) {
              alert("Please fill in all fields");
              return; // Yahan se function rok do, post nahi hoga
            }
            axios
              .post("http://localhost:8080/api/register", {
                username: username,
                password: password,
              })
              .then((res) => {
                console.log(res.data);
                alert(res.data? "Registration successful" : "Registration failed");
              })
              .catch((err) => {
                console.error(err);
                alert(err);
              });
          }}
        >
          Register
        </button>
        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </>
  );
}
export default Register;
