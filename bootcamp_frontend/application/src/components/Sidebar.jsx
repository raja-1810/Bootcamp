import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage";

const Sidebar = () => {
  const { token, role } = useContext(GlobalContext);

  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Bootcamp</h2>
      <nav className="sidebar-nav">
        {token && (
          <>
            {/* Common routes for both user & publisher */}
            <NavLink
              to="/allbootcamps"
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              All Bootcamps
            </NavLink>

            <NavLink
              to="/allcourses"
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              All Courses
            </NavLink>

            {/* Publisher-only routes */}
            {role === "publisher" && (
              <>
                <NavLink
                  to="/addbootcamp"
                  className={({ isActive }) =>
                    isActive ? "sidebar-link active" : "sidebar-link"
                  }
                >
                  Add Bootcamp
                </NavLink>

                <NavLink
                  to="/addcourse"
                  className={({ isActive }) =>
                    isActive ? "sidebar-link active" : "sidebar-link"
                  }
                >
                  Add Course
                </NavLink>
              </>
            )}
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
