import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    pname: "",
    qty: "",
    price: "",
    description: "",
    imageurl: "",
    category: { cid: "" },
  });

  const token = localStorage.getItem("token");
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/product", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProducts(res.data);
      });
  }, []);
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/category", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCategories(res.data));
  }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") {
      setForm({ ...form, category: { cid: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put("http://localhost:8080/api/product", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Product updated!");
        setIsEditing(false);
      } else {
        await axios.post("http://localhost:8080/api/product", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Product added!");
      }

      const res = await axios.get("http://localhost:8080/api/product", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);

      setForm({
        pname: "",
        qty: "",
        price: "",
        description: "",
        imageurl: "",
        category: { cid: "" },
      });
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };
  const handledelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/product/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Product deleted!");
      const res = await axios.get("http://localhost:8080/api/product", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  };
  const handleEdit = (p) => {
    setForm({
      id: p.id,
      pname: p.pname,
      qty: p.qty,
      price: p.price,
      description: p.description,
      imageurl: p.imageurl,
      category: { cid: p.category?.cid || "" },
    });
    setIsEditing(true);
  };

  return (
    <div className="container mt-4">
      <h3>Manage Products</h3>

      {/* Add Product Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row g-3">
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Product Name"
              name="pname"
              value={form.pname}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="Qty"
              type="number"
              name="qty"
              value={form.qty}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="Price"
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Image URL"
              name="imageurl"
              value={form.imageurl}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              name="category"
              value={form.category.cid}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.cid} value={cat.cid}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100">Add</button>
          </div>
        </div>
      </form>

      {/* Products Table */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.pname}</td>
              <td>{p.qty}</td>
              <td>{p.price}</td>
              <td>{p.description}</td>
              <td>
                {p.imageurl && (
                  <img src={p.imageurl} alt="" width="60" height="40" />
                )}
              </td>
              <td>{p.category?.name}</td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-warning me-2 "
                  onClick={() => handleEdit(p)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handledelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageProducts;
