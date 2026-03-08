import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <aside className="sidebar">

      <h2 className="logo">JobTracker</h2>

      <nav className="sidebar-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/jobs">Applications</NavLink>
        <NavLink to="/add-job">Add Job</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>

    </aside>
  );
}

export default Navbar;