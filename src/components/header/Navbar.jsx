import { Link } from "react-router-dom";
import LinkNav from "./LinkNav";
import navLinks from "./NavLinks";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(
   localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav className="w-full px-4 lg:px-8 ">
      <div className="w-full max-w-[1028px] h-16 mx-auto mt-3 px-4 flex items-center justify-between gap-4 lg:gap-8 bg-default-light shadow-3xl rounded-full">
        <Link to={"/"}>
          <div className="flex items-center gap-3 cursor-pointer">
            <img
              src="src/assets/icon/header/Logo.png"
              alt="آکادمی کد نویسی بحر"
              className="w-11.5 h-12"
            />
            <span className="font-bold text-purple-primary text-xl">
              آکادمی کد نویسی بحر
            </span>
          </div>
        </Link>

        <ul className="flex items-center gap-8 text-default-black font-medium text-sm">
          {navLinks.map((item) => (
            <LinkNav key={item.id} title={item.title} path={item.path} />
          ))}
        </ul>

        <div className=" flex justify-center gap-3">
          <button className="hover:opacity-80 transition-opacity cursor-pointer">
            <img
              src="src/assets/icon/header/notification.png"
              alt="اعلانات"
              className="w-5 h-5 "
            />
          </button>
          <button
            onClick={()=>{ setDarkMode(!darkMode)}}
            className="hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img
              src="src/assets/icon/header/Dark_Mode_Icon.png"
              alt="دارک مود & لایت مود"
              className="w-5 h-5 "
            />
          </button>
          <button className="hover:opacity-80 transition-opacity cursor-pointer">
            <img
              src="src/assets/icon/header/search-icon.png"
              alt="جست‌جو"
              className="w-5 h-5 "
            />
          </button>

          <button className="bg-purple-primary text-default-black px-6 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-opacity whitespace-nowrap shadow-md shadow-purple-primary cursor-pointer">
            ورود / ثبت نام
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
