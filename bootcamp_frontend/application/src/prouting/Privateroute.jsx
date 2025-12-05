import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage";

const PrivateRoute = ({ allowedRoles }) => {
  const { token, role } = useContext(GlobalContext);

  if (!token) {
    return <Navigate to="/" replace />; // redirect to signin if not logged in
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/home" replace />; // redirect if role not allowed
  }

  return <Outlet />; // show the protected route
};

export default PrivateRoute;
