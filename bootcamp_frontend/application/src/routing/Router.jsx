import { createBrowserRouter } from "react-router-dom";
import Singin from "../components/Singin";
import Singup from "../components/Singup";
import Home from "../components/Home";
import App from "../App";
import Allbootcamps from "../components/Allbootcamps";
import AddBootcamp from "../components/Addbootcamp";
import EditBootcamp from "../components/Editbootcamp";
import Allcourse from "../components/Allcourse";
import EditCourse from "../components/Editcourse";
import AddCourse from "../components/Addcourse";
import PrivateRoute from "../prouting/Privateroute"; // ✅ Import

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Singin /> },
      { path: "/signup", element: <Singup /> },
      { path: "/home", element: <Home /> },

      // ✅ User + Publisher can access these
      {
        element: <PrivateRoute allowedRoles={["user", "publisher"]} />,
        children: [
          { path: "/allbootcamps", element: <Allbootcamps /> },
          { path: "/allcourses", element: <Allcourse /> },
        ],
      },

      // ✅ Only Publisher can access these
      {
        element: <PrivateRoute allowedRoles={["publisher"]} />,
        children: [
          { path: "/addbootcamp", element: <AddBootcamp /> },
          { path: "/editbootcamp/:id", element: <EditBootcamp /> },
          { path: "/addcourse", element: <AddCourse /> },
          { path: "/editcourse/:id", element: <EditCourse /> },
        ],
      },
    ],
  },
]);

export default routes;
