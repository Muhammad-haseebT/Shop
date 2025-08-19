import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function cart() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  useEffect(() => {
    const username = localStorage.getItem("username");

    axios
      .get(`http://localhost:8080/api/cart/${username}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProducts(res.data);
        const totalAmount = res.data.reduce(
          (acc, item) => acc + Number(item.p.price) * Number(item.quantity),
          0
        );
        setTotal(totalAmount);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const totalAmount = products.reduce(
      (acc, item) => acc + Number(item.p.price) * Number(item.quantity),
      0
    );
    setTotal(totalAmount);
  }, [products]);

  const handleRemove = (id) => {
    const username = localStorage.getItem("username");

    axios
      .delete(`http://localhost:8080/api/cart/${username}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res.data);

        const updatedProducts = products.filter((item) => item.p.id !== id);
        setProducts(updatedProducts);

        const totalAmount = updatedProducts.reduce(
          (acc, item) => acc + item.p.price * item.qty,
          0
        );
        setTotal(totalAmount);
      })
      .catch((err) => {
        console.error(err);
        alert("Error removing product from cart");
      });
  };
  const handleIncrease = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.p.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.p.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Cart</h1>
      <div className="row">
        {products.map((item) => (
          <div className="col-12 mb-3" key={item.p.id}>
            <div
              className="card flex-row align-items-center shadow-sm"
              style={{ height: "150px" }}
            >
              {/* Product Image */}
              <div style={{ width: "150px", flexShrink: 0 }}>
                <img
                  src={item.p.imageurl}
                  className="img-fluid h-100"
                  alt={item.p.pname}
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* Product Details */}
              <div className="card-body d-flex justify-content-between align-items-center w-100">
                <h5 className="card-title mb-0">{item.p.pname}</h5>

                {/* Quantity Controls */}
                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-outline-secondary btn-sm me-2"
                    onClick={() => handleDecrease(item.p.id)}
                  >
                    −
                  </button>
                  <span className="fw-bold">{item.quantity}</span>
                  <button
                    className="btn btn-outline-secondary btn-sm ms-2"
                    onClick={() => handleIncrease(item.p.id)}
                  >
                    +
                  </button>
                </div>

                <h5 className="mb-0 text-success">
                  Rs {item.p.price * item.quantity}
                </h5>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemove(item.p.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-end mb-4">
        <h3>Total: RS:{total}</h3>
      </div>

      <div className="text-center mt-4">
        <button className="btn btn-success" onClick={() => navigate("/home")}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
export default cart;
