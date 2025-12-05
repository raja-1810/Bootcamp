import React, { createContext, useState } from "react";

export const GlobalContext = createContext();

const Globalstorage = ({ children }) => {
  // initialize token & role from localStorage if available
  const [token, setToken] = useState(localStorage.getItem("token") || undefined);
  const [role, setRole] = useState(localStorage.getItem("role") || undefined);

  return (
    <GlobalContext.Provider value={{ token, setToken, role, setRole }}>
      {children}
    </GlobalContext.Provider>
  );
};

export default Globalstorage;
