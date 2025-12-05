import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage"; 

const Navbar = () => {
  const { token, setToken, setRole } = useContext(GlobalContext); 
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(undefined);
    setRole(undefined);
    localStorage.removeItem("token"); 
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">MyApp</div>

      <div className="nav-actions">
        {!token ? (
          <>
            <Link to="/" className="btn">Signin</Link>
            <Link to="/signup" className="btn btn-outline">Signup</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="btn btn-outline">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
