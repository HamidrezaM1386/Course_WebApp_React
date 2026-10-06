import { Outlet } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";

export const MainLayout = () => {
  return (
    <div dir="rtl" className="w-full min-h-screen flex flex-col overflow-x-hidden">
       <Header/> 
      <main className="w-full max-w-[1530px] mx-auto flex-1 border">
        <Outlet />
      </main>
      <Footer/>
    </div>
  );
};