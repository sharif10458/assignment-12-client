import { Link } from "react-router-dom";
import "../../styles/home.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <h4>NewsDaily</h4>
          <p>Your trusted source for breaking news and in-depth analysis from around the world.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/all-articles">All Articles</Link>
          <Link to="/subscription">Subscription</Link>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>Email: news@newsdaily.com</p>
          <p>Phone: +880 1700-000000</p>
          <p>Dhaka, Bangladesh</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 NewsDaily. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;