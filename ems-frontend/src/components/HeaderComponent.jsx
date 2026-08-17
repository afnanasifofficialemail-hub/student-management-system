import { NavLink } from "react-router-dom";

const HeaderComponent = () => {
  return (
    <header className="app-header">
      <nav className="app-navbar">
        <NavLink to="/" className="brand">
          Student<span>Hub</span>
        </NavLink>

        <div className="nav-links">
          <NavLink
            to="/students"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            Students
          </NavLink>

          <NavLink
            to="/departments"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            Departments
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default HeaderComponent;