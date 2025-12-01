import { Link } from "react-router-dom";
import "../styles/Navbar.css";
function Navbar({ isAuth, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Home</Link>
      {!isAuth && <Link to="/login" className="nav-link">Login</Link>}
      {!isAuth && <Link to="/register" className="nav-link">Register</Link>}
      {isAuth && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
      {isAuth && <button onClick={onLogout} className="logout-btn">Logout</button>}
    </nav>
  );
}
export default Navbar;
