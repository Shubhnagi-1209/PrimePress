import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import image from './logo.png';
import './navbar.css';

export default class NavBar extends Component {
  render() {
    const { theme, toggleTheme } = this.props;

    return (
      <nav className={`navbar navbar-expand-lg ${theme === "light" ? "navbar-light bg-light" : "navbar-dark bg-dark"}`}>
        <div className="container-fluid">

          {/* Logo */}
          <div className="custom-menubar">
            <img
              src={image}
              alt="App Logo"
              className="app-logo"
              style={{ width: '160px', height: 'auto' }}
            />
          </div>

          {/* Hamburger for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation links and theme button */}
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {["business","entertainment","general","health","science","sports","technology"].map(category => (
                <li key={category} className="nav-item">
                  <Link className="nav-link" to={`/${category}`}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Theme toggle button on the far right */}
            <div className="d-flex ms-auto">
              <button 
                className="theme-btn btn btn-outline-secondary"
                onClick={toggleTheme}
              >
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            </div>

          </div>
        </div>
      </nav>
    );
  }
}
