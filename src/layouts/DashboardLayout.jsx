import { Outlet, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const DashboardLayout = () => {
  const { logOut } = useAuth();

  const handleLogout = () => {
    logOut();
    localStorage.removeItem("token");
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-sidebar">
        <h3 className="sidebar-logo">Admin Panel</h3>
        <ul className="sidebar-links">
          <li><NavLink to="/dashboard">Overview</NavLink></li>
          <li><NavLink to="/dashboard/all-users">All Users</NavLink></li>
          <li><NavLink to="/dashboard/all-articles">All Articles</NavLink></li>
          <li><NavLink to="/dashboard/add-publisher">Add Publisher</NavLink></li>
        </ul>
        <button className="sidebar-logout" onClick={handleLogout}>Logout</button>
      </div>
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;