import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import Landing from "../pages/home/Landing";
import Login from "../components/authentication/Login";
import VerifyCode from "../components/authentication/VerifyCode";
import { NotFound } from "../pages/notFound";
import AuthLayout from "../layout/AuthLayout";
import ForgotPassword from "../components/authentication/ForgotPassword";
import ResetPassword from "../components/authentication/ResetPassword";

const router = createBrowserRouter([
  // Pages who need Header & Footer
  {
    element: <MainLayout />,
    children: [{ path: "/", element: <Landing /> }],
  },

  // Pages who do not need Header & Footer
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/verify-code", element: <VerifyCode /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> },
    ],
  },

  // NotFound Page route
  { path: "*", element: <NotFound /> },
]);

export default router;
