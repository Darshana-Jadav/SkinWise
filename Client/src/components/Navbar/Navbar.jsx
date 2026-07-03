import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="container navbar-container">

        <div className="logo">
          Skin<span>Wise</span>
        </div>

        <nav>

          <ul className="nav-links">

            <li><a href="#">Products</a></li>

            <li><a href="#">Ingredients</a></li>

            <li><a href="#">Concerns</a></li>

            <li><a href="#">Routine Builder</a></li>

            <li><a href="#">About</a></li>

          </ul>

        </nav>

        <div className="nav-buttons">

          <button className="login-btn">
            Login
          </button>

          <button className="primary-btn">
            Get Started
          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;