import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <h1 style={{ textAlign: "center", marginTop: "50px" }}>
      Welcome to Home Page 🎉
      <button className="btn"><Link to="/allbootcamps" style={{ marginTop: "20px", fontSize: "20px" }}>
        Bootcamps
      </Link></button>
    </h1>
  );
};

export default Home;
