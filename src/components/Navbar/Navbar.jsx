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
      setMenuOpen(false);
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
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-logo">
          News<span>Daily</span>
        </Link>

        <ul className="navbar-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/all-articles">All Articles</NavLink></li>
          <li><NavLink to="/subscription">Subscription</NavLink></li>
          {user && <li><NavLink to="/add-article">Add Articles</NavLink></li>}
          {user && <li><NavLink to="/my-articles">My Articles</NavLink></li>}
          {user && isAdmin && <li><NavLink to="/dashboard">Dashboard</NavLink></li>}
        </ul>

        <div className="navbar-right">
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

        <div
          className="navbar-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/all-articles" onClick={() => setMenuOpen(false)}>All Articles</NavLink>
        <NavLink to="/subscription" onClick={() => setMenuOpen(false)}>Subscription</NavLink>
        {user && <NavLink to="/add-article" onClick={() => setMenuOpen(false)}>Add Articles</NavLink>}
        {user && <NavLink to="/my-articles" onClick={() => setMenuOpen(false)}>My Articles</NavLink>}
        {user && isAdmin && <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>}

        <div className="mobile-menu-bottom">
          {user ? (
            <>
              <Link to="/my-profile" onClick={() => setMenuOpen(false)}>
                <img
                  src={user.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt="User"
                  className="nav-user-photo"
                />
              </Link>
              <button className="nav-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="nav-register-btn" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;