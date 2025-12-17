import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "../Home/Home";
import About from "../About/About";
import Contact from "../Contact/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "about",
        element: <About />,
      },

      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
]);

export default router;
