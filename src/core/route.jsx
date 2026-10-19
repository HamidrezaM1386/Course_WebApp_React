import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import Landing from "../components/landing/Landing";
import Login from "../components/authentication/Login";

const router = createBrowserRouter([
  // Pages who need Header & Footer
  {
    element: <MainLayout />,
    children: [{ path: "/", element: <Landing /> }],
  },

  // Pages who do not need Header & Footer
  { path: "/login", element: <Login /> },
]);

export default router;
