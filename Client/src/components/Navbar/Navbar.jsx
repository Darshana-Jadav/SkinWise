import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-container">

        <Link
          to="/"
          className="logo"
        >
          Skin<span>Wise</span>
        </Link>

        <nav>
          <ul className="nav-links">

            <li>
              <Link to="/">
                Home
              </Link>
            </li>

            <li>
              <Link to="/learn">
                Learn
              </Link>
            </li>

            <li>
              <a href="#top-picks">
                Products
              </a>
            </li>

            <li>
              <a href="#">
                Suggest Product
              </a>
            </li>

            <li>
              <a href="#">
                About
              </a>
            </li>

          </ul>
        </nav>

        <div className="nav-buttons">

          <Link
            to="/login"
            className="login-btn"
          >
            Login
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;