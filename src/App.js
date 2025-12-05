import './App.css';
import React, { Component } from 'react';
import NavBar from './components/NavBar';
import News from './components/News';
import Login from './components/login';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedIn: false,
      theme: "light"
    };
  }

  handleLogin = () => {
    this.setState({ isLoggedIn: true });
  }

  toggleTheme = () => {
    this.setState(prevState => ({
      theme: prevState.theme === "light" ? "dark" : "light"
    }));
  }

  render() {
    const { isLoggedIn, theme } = this.state;

    return (
      <div className={`app ${theme}`}> {/* Apply theme class */}
        <Router>

          {/* Show NavBar only if logged in, pass theme props */}
          {isLoggedIn && <NavBar theme={theme} toggleTheme={this.toggleTheme} />}

          <Routes>
            {/* Login Page */}
            <Route
              path="/login"
              element={
                isLoggedIn
                  ? <Navigate to="/" replace />
                  : <Login onLogin={this.handleLogin} />
              }
            />

            {/* News Category Pages */}
            {[
              { path: "/", key: "general", category: "general" },
              { path: "/business", key: "business", category: "business" },
              { path: "/entertainment", key: "entertainment", category: "entertainment" },
              { path: "/general", key: "general2", category: "general" },
              { path: "/health", key: "health", category: "health" },
              { path: "/science", key: "science", category: "science" },
              { path: "/sports", key: "sports", category: "sports" },
              { path: "/technology", key: "technology", category: "technology" }
            ].map(({ path, key, category }) => (
              <Route
                key={key}
                path={path}
                element={
                  isLoggedIn
                    ? <News key={key} pageSize={5} country="us" category={category} />
                    : <Navigate to="/login" replace />
                }
              />
            ))}

          </Routes>
        </Router>
      </div>
    );
  }
}
