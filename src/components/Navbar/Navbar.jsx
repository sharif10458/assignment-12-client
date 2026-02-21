import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useAdmin from "../../hooks/useAdmin";
import Swal from "sweetalert2";
import "../../styles/navbar.css";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const isAdmin = useAdmin();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logOut();
      localStorage.removeItem("token");
      Swal.fire({
        icon: "success",
        title: "Logged Out Successfully!",
        showConfirmButton: false,
        timer: 1500
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        News<span>Daily</span>
      </Link>

      <div className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/all-articles">All Articles</NavLink></li>
        <li><NavLink to="/subscription">Subscription</NavLink></li>
        {user && <li><NavLink to="/add-article">Add Articles</NavLink></li>}
        {user && <li><NavLink to="/my-articles">My Articles</NavLink></li>}
        {user && isAdmin && <li><NavLink to="/dashboard">Dashboard</NavLink></li>}
      </ul>

      <div className={`navbar-right ${menuOpen ? "open" : ""}`}>
        {user ? (
          <>
            <Link to="/my-profile">
              <img
                src={user.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                alt="User"
                className="nav-user-photo"
                title={user.displayName}
              />
            </Link>
            <button className="nav-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login-btn">Login</Link>
            <Link to="/register" className="nav-register-btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;