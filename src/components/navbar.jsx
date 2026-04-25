import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSignInAlt, FaUserPlus, FaBoxOpen, FaInfoCircle } from 'react-icons/fa';

function NavbarComponent() {
  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/home">
          <FaInfoCircle className="me-1" /> React API UI
        </Link>
        <div className="d-flex gap-2 flex-wrap">
          <Link className="btn btn-sm btn-outline-light" to="/home">
            <FaHome className="me-1" /> Home
          </Link>
          <Link className="btn btn-sm btn-outline-light" to="/login">
            <FaSignInAlt className="me-1" /> Login
          </Link>
          <Link className="btn btn-sm btn-outline-light" to="/signup">
            <FaUserPlus className="me-1" /> Signup
          </Link>
          <Link className="btn btn-sm btn-outline-light" to="/product">
            <FaBoxOpen className="me-1" /> Product
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavbarComponent;