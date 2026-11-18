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

const DashboardLayout = () => {
  const navigate = useNavigate();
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
  ];

  return (
    <div className="min-h-screen flex p-10 gap-12" dir="rtl">
      {/* right section */}
      <aside className="w-85.5 bg-dashboard-box-bg rounded-3xl shadow-sm flex flex-col justify-between p-6 shrink-0 h-[calc(100vh-2rem)] sticky top-4">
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
                  <img src={item.icon} alt={item.title} />
                  <span className="text-[18px]">{item.title}</span>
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
        <header className="bg-dashboard-box-bg rounded-3xl shadow-sm h-21 px-6 flex flex-row-reverse items-center justify-between">
          <button className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-purple-primary transition-colors">
            <img src={notificationIcon} alt="notification" />
          </button>

          <div className="flex flex-row-reverse items-center gap-3">
            <div className="text-right text-default-black">
              <p className="">باقر</p>
              <p className="text-sm">دانشجو</p>
            </div>
            <img
              src={peppeProfileIcon}
              alt="profilePicture"
              className="w-12 h-12 rounded-full bg-purple-primary/20"
            />
          </div>
        </header>

        {/* dynamic left section */}
        <div className="flex-1 bg-dashboard-box-bg rounded-3xl shadow-sm p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
