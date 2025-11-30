import { createBrowserRouter } from "react-router-dom";
import Rootlayouts from "../layouts/Rootlayouts";
import Home from "../pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Rootlayouts />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },
]);