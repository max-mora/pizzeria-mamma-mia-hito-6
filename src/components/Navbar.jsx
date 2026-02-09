import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const Navbar = () => {
  const { total } = useContext(CartContext);
  const { token, logout } = useContext(UserContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">🍕 Mamma Mía</Link>

      <div className="d-flex gap-2">
        {token ? (
          <>
            <Link className="btn btn-outline-light" to="/profile">Profile</Link>
            <button className="btn btn-outline-light" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-outline-light" to="/login">Login</Link>
            <Link className="btn btn-outline-light" to="/register">Register</Link>
          </>
        )}

        <Link className="btn btn-outline-light" to="/cart">
          🛒 Total: ${total}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;



