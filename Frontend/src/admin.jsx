import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import AdminNav from "./AdminNav.jsx";
function admin() {
  return (
    <>
      <AdminNav />
      <div className="container mt-5">
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Manage Products</h5>
                <p className="card-text">Add, edit, or delete products.</p>
                <Link to="/admin/products" className="btn btn-primary">
                  Go to Products
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Manage Categories</h5>
                <p className="card-text">Add, edit, or delete Categories.</p>
                <Link to="/admin/categories" className="btn btn-primary">
                  Go to categories
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Manage Orders</h5>
                <p className="card-text">View and manage customer orders.</p>
                <Link to="/admin/orders" className="btn btn-primary">
                  Go to Orders
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Manage Users</h5>
                <p className="card-text">View and manage user accounts.</p>
                <Link to="/admin/users" className="btn btn-primary">
                  Go to Users
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default admin;
