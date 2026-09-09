import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <>
      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={closeMenu}
        />
      )}

      <header className="navbar">

        <div className="container navbar-container">

          {/* Left */}

          <div className="left-section">

            <button
              className="menu-btn"
              onClick={toggleMenu}
              aria-label="Toggle Menu"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            <Link
              to="/"
              className="logo"
              onClick={closeMenu}
            >
              Skin<span>Wise</span>
            </Link>

          </div>

          {/* Navigation */}

          <nav className={`nav ${menuOpen ? "active" : ""}`}>

            <ul className="nav-links">

              <li>
                <NavLink
                  to="/"
                  end
                  onClick={closeMenu}
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/learn"
                  onClick={closeMenu}
                >
                  Learn
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/products"
                  onClick={closeMenu}
                >
                  Products
                </NavLink>
              </li>

              {user && (
                <li>
                  <NavLink
                    to="/favorites"
                    onClick={closeMenu}
                  >
                    Favorites
                  </NavLink>
                </li>
              )}

              <li>
                <NavLink
                  to="/quiz"
                  onClick={closeMenu}
                >
                  Find Your Match
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  onClick={closeMenu}
                >
                  About
                </NavLink>
              </li>

              {/* Mobile Auth */}

              <li className="mobile-auth">

                {user ? (
                  <>
                    <div className="mobile-user">

                      Hi, {user.name.split(" ")[0]}

                    </div>

                    <button
                      className="logout-btn"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="login-btn"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                )}

              </li>

            </ul>

          </nav>

          {/* Desktop Auth */}

          <div className="nav-buttons">

            {user ? (

              <div className="user-section">

                <span className="welcome-text">
                  Hi, {user.name.split(" ")[0]}
                </span>

                <button
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              </div>

            ) : (

              <Link
                to="/login"
                className="login-btn"
              >
                Login
              </Link>

            )}

          </div>

        </div>

      </header>
    </>
  );
}

export default Navbar;