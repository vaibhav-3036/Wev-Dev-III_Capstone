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
    <nav>
      <Link to="/">RentEasy</Link>
      {user && <Link to={"/" + user.role}>Dashboard</Link>}
      {user && user.role === "owner" && <Link to="/add">Add Property</Link>}
      {!user && <Link to="/login">Login</Link>}
      {!user && <Link to="/register">Register</Link>}
      {user && <button onClick={handleLogout}>Logout ({user.name})</button>}
    </nav>
  );
}

export default Navbar;
