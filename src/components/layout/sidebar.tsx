import { NavLink } from "react-router";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Menu</h2>

      <nav className="sidebar-menu">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "menu-item active" : "menu-item"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/product"
          className={({ isActive }) =>
            isActive ? "menu-item active" : "menu-item"
          }
        >
          Product
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
