import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">AR Face Video</Link>
      </div>

      <ul className="nav-links">
        <li>
          <Link className={isActive("/")} to="/">
            Home
          </Link>
        </li>

        <li>
          <Link className={isActive("/scan")} to="/scan">
            Scan
          </Link>
        </li>

        <li>
          <Link className={isActive("/admin")} to="/admin">
            Admin
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
