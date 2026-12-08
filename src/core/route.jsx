import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import Landing from "../components/landing/Landing";
import Login from "../components/authentication/Login";
import VerifyCode from "../components/authentication/VerifyCode";
import { NotFound } from "../pages/notFound";
import AuthLayout from "../layout/AuthLayout";
import ForgotPassword from "../components/authentication/ForgotPassword";
import ResetPassword from "../components/authentication/ResetPassword";
import Register from "../components/authentication/Register";
import RegisterVerifyCode from "../components/authentication/register-components/RegisterVerifyCode";
import PersonalInfo from "../components/authentication/register-components/PersonalInfo";
import DashboardLayout from "../layout/DashboardLayout";
import DashboardHome from "../pages/dashboard/DashboardHome";
import Courses from "../pages/dashboard/Courses";
import Reservations from "../pages/dashboard/Reservations";
import FavoriteCourses from "../pages/dashboard/FavoriteCourses";
import FavoriteBlogs from "../pages/dashboard/FavoriteBlogs";
import Profile from "../pages/dashboard/Profile";
import Payments from "../pages/dashboard/Payments";
import Course from "../pages/course/Course";
import CourseDetail from "../pages/CourseDetail/CourseDetail";
import Blog from "../pages/blog/Blog";
import AboutUs from "../pages/AboutUs";
import BlogDetail from "../pages/BlogDetail/BlogDetail";
import MyGoals from "../pages/dashboard/MyGoals/MyGoals";
const router = createBrowserRouter([
  // Pages who need Header & Footer
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/courses", element: <Course /> },
      { path: "/courses/:id", element: <CourseDetail /> },
      { path: "/blog-detail/:id", element: <BlogDetail /> },
      { path: "/blogs", element: <Blog /> },
      { path: "/about", element: <AboutUs /> },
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
      {
        path: "/forgot-password/reset-password/:resetCode",
        element: <ResetPassword />,
      },
      // Register
      { path: "/register", element: <Register /> },
      { path: "/register/verify-code", element: <RegisterVerifyCode /> },
      {
        path: "/register/verify-code/personal-info",
        element: <PersonalInfo />,
      },
    ],
  },

  // dashboard
  {
    element: <DashboardLayout />,
    children: [
      { path: "/dashboard", element: <DashboardHome /> },
      { path: "/dashboard/courses", element: <Courses /> },
      { path: "/dashboard/reservations", element: <Reservations /> },
      { path: "/dashboard/favorite-courses", element: <FavoriteCourses /> },
      { path: "/dashboard/favorite-blogs", element: <FavoriteBlogs /> },
      { path: "/dashboard/profile", element: <Profile /> },
      { path: "/dashboard/payments", element: <Payments /> },
      { path: "/dashboard/my-goals", element: <MyGoals /> },
    ],
  },

  // NotFound Page route
  { path: "*", element: <NotFound /> },
]);

export default router;
