import React, { useState, useEffect } from "react";
import axios from "axios";

function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:8080/api/category", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCategories(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(
        `http://localhost:8080/api/category/${editingId}`,
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } else {
      await axios.post(
        "http://localhost:8080/api/category",
        { name },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    }
    setName("");
    setEditingId(null);
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/api/category/${id}`);
    fetchCategories();
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setEditingId(cat.cid);
  };

  return (
    <div className="container mt-4">
      <h3>Manage Categories</h3>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-3 d-flex">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Category Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat, idx) => (
            <tr key={cat.cid}>
              <td>{idx + 1}</td>
              <td>{cat.name}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(cat)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(cat.cid)}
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

export default ManageCategories;
