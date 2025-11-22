import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ddd" }}>
      <Link to="/">Inicio</Link>

      {user ? (
        <>
          <span style={{ marginLeft: "1rem" }}>Hola, {user.name}</span>
          <button style={{ marginLeft: "1rem" }} onClick={logout}>
            Cerrar sesión
          </button>
        </>
      ) : (
        <>
          <Link style={{ marginLeft: "1rem" }} to="/login">
            Ingresar
          </Link>
          <Link style={{ marginLeft: "1rem" }} to="/register">
            Registrarme
          </Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
