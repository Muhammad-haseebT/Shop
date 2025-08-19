import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { Link, Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import accountLogo from "./assets/account.png";
import "bootstrap-icons/font/bootstrap-icons.css";
import FilterControls from "./filterControls.jsx";
import cart from "./cart";
import ProductDetail from "./ProductDetail.jsx";
function ProductCard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sortOrder, setSortOrder] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("Token:", token);

    axios
      .get("http://localhost:8080/api/product", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:8080/api/category", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    setFilteredProducts(
      products
        .filter((product) => {
          return (
            (selectedCategory
              ? product.category.cid === selectedCategory
              : true) &&
            (searchTerm
              ? product.pname.toLowerCase().includes(searchTerm.toLowerCase())
              : true)
          );
        })
        .sort((a, b) => {
          if (sortOrder === "asc") {
            return a.price - b.price;
          } else {
            return b.price - a.price;
          }
        })
    );
  }, [products, selectedCategory, searchTerm, sortOrder]);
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

  const handlecategoryChange = (eid) => {
    setSelectedCategory(eid ? Number(eid) : "");
  };

  return (
    <div className="row mb-4 align-items-center justify-content-center">
      <div className="col-md-12 mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <button
              className="btn btn-danger"
              onClick={() => {
                localStorage.removeItem("username");
                localStorage.removeItem("token");
                localStorage.removeItem("role");
                localStorage.removeItem("session");
                navigate("/");
              }}
            >
              Logout
            </button>
          </div>
          <h1 className="text-center">Product</h1>
          <h5>
            {localStorage.getItem("username")}
            <img
              src={accountLogo}
              alt="logo"
              style={{ width: "50px", height: "50px" }}
            />
            <i
              className="bi bi-cart"
              onClick={() => {
                navigate("/cart");
              }}
              style={{ fontSize: "1.5rem", cursor: "pointer" }}
            ></i>
          </h5>
        </div>
      </div>
      <FilterControls
        categories={categories}
        onSearch={setSearchTerm}
        onCategoryChange={handlecategoryChange}
        onSortChange={setSortOrder}
      />

      <div className="row ">
        {filteredProducts.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div
              className="card h-100 shadow-sm  "
              onClick={() => {
                navigate("/productdetail", { state: { pr: product } });
              }}
              style={{ cursor: "pointer" }}
            >
              <img
                src={product.imageurl}
                className="card-img-top"
                alt={product.pname}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.pname}</h5>

                <h6 className="text-success">Rs. {product.price}</h6>
                <h6>Stock:{product.qty}</h6>
              </div>
              <div className="card-footer bg-transparent">
                <button
                  className="btn btn-primary w-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlecart(product);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCard;
