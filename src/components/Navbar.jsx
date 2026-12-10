import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import Logo from "./Logo.jsx";

export function AuthNav() {
  return (
    <div className="auth-nav">
      <Link to="/" className="logo"><Logo /> Voxguard</Link>
      <Link to="/" className="back">← Back to home</Link>
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const initial = ((user && (user.name || user.email)) || "U")[0].toUpperCase();

  const doLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="nav-wrap">
      <nav className="nav">
        <Link to={user ? "/dashboard" : "/"} className="logo">
          <Logo /> Voxguard
        </Link>
        <div className="links">
          <NavLink to="/analyze">Analyze<span className="ar">↓</span></NavLink>
          <NavLink to="/about">About<span className="ar">↓</span></NavLink>
          <NavLink to="/pricing">Pricing<span className="ar">↓</span></NavLink>
          <NavLink to="/support">Support<span className="ar">↓</span></NavLink>
        </div>
        <div className="right">
          {!user && <Link to="/signin" className="btn sm">Login</Link>}
          {user && (
            <Link to="/profile" className="avatar" title="Profile">{initial}</Link>
          )}
          {user && pathname === "/dashboard" && (
            <button className="btn sm" onClick={doLogout}>Log out</button>
          )}
          {user && pathname !== "/dashboard" && (
            <>
              <Link to="/dashboard" className="btn sm">Dashboard</Link>
              <Link to="/dashboard" className="btn sm sq" aria-label="Go to dashboard">→</Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}
