import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import Landing from "../pages/home/Landing";
import Login from "../components/authentication/Login";
import VerifyCode from "../components/authentication/VerifyCode";
import { NotFound } from "../pages/notFound";
import AuthLayout from "../layout/AuthLayout";
import ForgotPassword from "../components/authentication/ForgotPassword";
import ResetPassword from "../components/authentication/ResetPassword";
import Register from "../components/authentication/Register";
import RegisterVerifyCode from "../components/authentication/register-components/RegisterVerifyCode";
import PersonalInfo from "../components/authentication/register-components/PersonalInfo";
import Course from "../pages/course/Course";
import Blog from "../pages/blog/Blog";

const router = createBrowserRouter([
  // Pages who need Header & Footer
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/courses", element: <Course /> },
      { path: "/blogs", element: <Blog /> },
    ],
  },

  // Pages who do not need Header & Footer
  {
    element: <AuthLayout />,
    children: [
      // Login
      { path: "/login", element: <Login /> },
      { path: "/login/verify-code", element: <VerifyCode /> },
      // Forgot Password
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/forgot-password/reset-password", element: <ResetPassword /> },
      // Register
      { path: "/register", element: <Register /> },
      { path: "/register/verify-code", element: <RegisterVerifyCode /> },
      {
        path: "/register/verify-code/personal-info",
        element: <PersonalInfo />,
      },
    ],
  },

  // NotFound Page route
  { path: "*", element: <NotFound /> },
]);

export default router;
