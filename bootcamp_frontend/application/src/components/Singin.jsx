import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setToken, setRole } = useContext(GlobalContext);
  const navigate = useNavigate();

  const handleSignin = async (e) => {
    e.preventDefault();


    try {
      const response = await fetch("http://localhost:5000/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setToken(data.token);
        setRole(data.user.role);
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);

        toast.success("Login successful!");
        setTimeout(() => {
          navigate("/home");
        }, 1500);

      } else {
        toast.error(data.error || "Login failed!");
      }

      console.log("Signin Response:", data);
    } catch (err) {
      console.error("Signin error:", err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="auth-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <form className="auth-form" onSubmit={handleSignin}>
        <h2>Sign In</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btnn">Sign In</button>

        <p className="switch-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Signin;
