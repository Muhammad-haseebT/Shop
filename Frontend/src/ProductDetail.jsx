import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function ProductDetail() {
  const { state } = useLocation();
  const pr = state?.pr || {};

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const username = localStorage.getItem("username");
  const handlecart = (pr) => {
    axios
      .post(
        "http://localhost:8080/api/cart",
        {
          username: localStorage.getItem("username"),
          p: {
            id: pr.id,
            pname: pr.pname,
            price: pr.price,
            imageurl: pr.imageurl,
          },
          quantity: 1,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      )
      .then((res) => {
        console.log(res.data);
        alert("Product added to cart successfully");
      })
      .catch((err) => {
        console.error(err);
        alert("Error adding product to cart");
      });
  };
  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-6">
            <img src={pr.imageurl} className="img-fluid" alt={pr.pname} />
          </div>
          <div className="col-md-6">
            <h2>{pr.pname}</h2>
            <p>{pr.description}</p>
            <h3>Price: ${pr.price}</h3>
            <button
              className="btn btn-primary"
              onClick={() => {
                handlecart(pr);
                navigate("/cart");
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductDetail;
