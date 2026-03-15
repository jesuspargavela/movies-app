import { NavLink } from "react-router";

import "./nav-bar.css";

function NavBar() {
  return (
    <nav className="nav-container">
      <ul className="nav-container-list">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "nav-link")}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/favorites"
            className={({ isActive }) => (isActive ? "active" : "nav-link")}
          >
            Favorites
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
