import { Outlet, NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import dashboardIcon from "../assets/icon/dashboard/dashboard.svg";
import courseIcon from "../assets/icon/dashboard/course.svg";
import reservationIcon from "../assets/icon/dashboard/reserve.svg";
import favoriteCourseIcon from "../assets/icon/dashboard/favoriteCourse.svg";
import favoriteBlogsIcon from "../assets/icon/dashboard/favoriteBlogs.svg";
import profileIcon from "../assets/icon/dashboard/profile.svg";
import paymentsIcon from "../assets/icon/dashboard/payments.svg";
import logoutIcon from "../assets/icon/dashboard/logout.svg";
import notificationIcon from "../assets/icon/dashboard/notification.svg";
import peppeProfileIcon from "../assets/icon/dashboard/peppeProfile.svg";
import logoIcon from "../assets/images/Logo.svg";
import { useState } from "react";
import { useProfileInfo } from "../queries/useProfile";
import Obj from "../../src/assets/icon/dashboard/ObjIcon.png";
const DashboardLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { data: profile } = useProfileInfo();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { id: 1, title: "داشبورد", path: "/dashboard", icon: dashboardIcon },
    {
      id: 2,
      title: "دوره من",
      path: "/dashboard/courses",
      icon: courseIcon,
    },
    {
      id: 3,
      title: "رزرو من",
      path: "/dashboard/reservations",
      icon: reservationIcon,
    },
    {
      id: 4,
      title: "دوره های موردعلاقه",
      path: "/dashboard/favorite-courses",
      icon: favoriteCourseIcon,
    },
    {
      id: 5,
      title: "بلاگ های موردعلاقه",
      path: "/dashboard/favorite-blogs",
      icon: favoriteBlogsIcon,
    },
    {
      id: 6,
      title: "پروفایل",
      path: "/dashboard/profile",
      icon: profileIcon,
    },
    {
      id: 7,
      title: "پرداخت ها",
      path: "/dashboard/payments",
      icon: paymentsIcon,
    },
    {
      id: 8,
      title: "اهداف من",
      path: "/dashboard/my-goals",
      icon: Obj,
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row p-4 lg:p-10 gap-4 lg:gap-12 relative bg-background-default"
      dir="rtl"
    >
      {/* right section */}
      <aside className="hidden lg:flex lg:w-[260px] xl:w-85.5 bg-dashboard-box-bg rounded-3xl shadow-sm flex-col justify-between p-6 shrink-0 sticky top-4">
        <div className="w-57.5">
          {/* logo section */}
          <div className="flex items-center gap-3 mb-10 px-2">
            <img src={logoIcon} alt="logo" className="w-12 h-12" />
            <Link to={"/"}>
              <span className="font-[KalamehNumberBold] text-purple-primary text-[20px] whitespace-nowrap cursor-pointer">
                آکادمی کد نویسی بحر
              </span>
            </Link>
          </div>
          {/* menu */}
          <ul className="flex flex-col gap-6">
            {menuItems.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === "/dashboard"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-3 rounded-3xl transition-colors h-11 select-none ${isActive ? "bg-purple-primary text-default-light" : "text-default-black hover:bg-purple-primary-bg hover:text-purple-primary"} `
                  }
                >
                  {item.id === 8 ? (
                    <span className="relative w-6 h-6 shrink-0">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="absolute w-6 h-6 max-w-none object-contain top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      />
                    </span>
                  ) : (
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-6 h-6 shrink-0 object-contain"
                    />
                  )}
                  <span className="text-[18px] whitespace-nowrap">
                    {item.title}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        {/* exit */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full h-10.5 py-3 rounded-3xl border-2 border-error text-error font-[DanaNumberBold] hover:bg-error hover:text-default-light transition-colors cursor-pointer"
        >
          <span> خروج </span>
          <img src={logoutIcon} alt="logout" />
        </button>
      </aside>

      <main className="flex-1 flex flex-col gap-4">
        <header className="bg-dashboard-box-bg rounded-3xl shadow-sm h-21 px-4 md:px-6 py-2 flex flex-row-reverse items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-purple-primary transition-colors">
              <img src={notificationIcon} alt="notification" />
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden text-default-black w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center hover:text-purple-primary transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
          <div className="flex flex-row-reverse items-center gap-3">
            <div className="text-right text-default-black">
              <p className="">
                {profile?.fName} {profile?.lName}
              </p>
              <p className="text-sm">{profile?.roleName || "دانشجو"}</p>
            </div>
            {profile?.userPicture?.at(-1)?.puctureAddress ? (
              <img
                src={profile?.userPicture?.at(-1)?.puctureAddress}
                alt="profilePicture"
                className="w-12 h-12 rounded-full bg-purple-primary/20"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-purple-primary/20 flex items-center justify-center text-purple-primary font-[DanaNumberBold] text-xl">
                {profile?.fName?.charAt(0) || "ب"}
              </div>
            )}
          </div>
        </header>

        {/* dynamic left section */}
        <div className="flex-1 bg-dashboard-box-bg rounded-3xl shadow-sm p-6">
          <Outlet />
        </div>
      </main>

      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 transition-opacity duration-300 lg:hidden"
        ></div>
      )}

      <div
        className={`fixed bottom-0 inset-x-0 bg-default-light rounded-t-4xl shadow-2xl z-50 px-5 pb-6 flex flex-col max-h-[85vh] transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="pt-3 pb-2 flex justify-center items-center shrink-0">
          <div
            onClick={() => setIsMenuOpen(false)}
            className="w-12 h-1.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition-colors"
          ></div>
        </div>

        <ul className="flex flex-col overflow-y-auto scrollbar-none flex-1 divide-y divide-gray-50/60 my-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center gap-4 py-3.5 transition-colors ${
                    isActive
                      ? "text-purple-primary font-[DanaNumberBold]"
                      : "text-default-black hover:text-purple-primary"
                  }`
                }
              >
                <img src={item.icon} alt="" className="w-6 h-6 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm">{item.title}</span>
                </div>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="pt-4 mt-2 border-t border-gray-gray100 shrink-0">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full h-12 rounded-2xl bg-error/10 text-error font-[DanaNumberBold] transition-colors cursor-pointer"
          >
            <span> خروج </span>
            <img src={logoutIcon} alt="logout" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
