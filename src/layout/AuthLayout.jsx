import React from "react";
import Login from "../components/authentication/Login";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="w-full min-h-screen overflow-x-hidden" dir="rtl">
      <Outlet/>
    </div>
  );
};

export default AuthLayout;
