import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Rent<span>Easy</span>
      </Link>
      <div className="nav-links">
        <Link to="/">Browse</Link>
        {user && <Link to={"/" + user.role}>Dashboard</Link>}
        {user && user.role === "owner" && <Link to="/add">Add Property</Link>}
      </div>
      <div className="nav-links spacer">
        {user && (
          <>
            <span className={"role-badge " + user.role}>{user.role}</span>
            <button className="btn-outline" onClick={handleLogout}>
              Logout ({user.name})
            </button>
          </>
        )}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
