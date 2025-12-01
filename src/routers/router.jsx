import { createBrowserRouter } from "react-router-dom";
import Rootlayouts from "../layouts/Rootlayouts";
import Home from "../pages/Home/Home";
import Coverage from "../pages/Coverage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Rootlayouts />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path:"/coverage",
        element:<Coverage/>,
        loader:()=> fetch('/serviceCenter.json').then(res=>res.json())
      }
    ],
  },
]);