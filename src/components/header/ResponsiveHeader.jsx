import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinksMobile } from "./NavLinks";

const ResponsiveHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div>
        <div className="w-full h-16 flex justify-between items-center pt-1 shadow-3xl bg-default-light">
          <Link to={"/"}>
            <div className="flex justify-center items-center cursor-pointer px-3">
              <img
                src="src/assets/icon/header/Logo.png"
                alt="آکادمی کد نویسی بحر"
                className="w-13.5 h-14.25"
              />
            </div>
          </Link>

          <div className="flex items-center gap-3 px-2">
            <button className="bg-purple-primary text-default-light text-xs font-medium px-4 py-2.5 rounded-full shadow-lg shadow-purple-primary/40 cursor-pointer">
              ورود / ثبت نام
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="text-default-black cursor-pointer"
            >
              <img
                src="src/assets/icon/header/menu.png"
                alt=""
                className="w-6 h-10"
              />
            </button>
          </div>
        </div>

        {/* background for close menu click empty space  */}
        {isMenuOpen && (
          <div
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-default-black/10 backdrop-blur-xs z-40 transition-opacity duration-300"
          ></div>
        )}

        {/* Menue mobile */}
        <div
          className={`fixed top-0 inset-x-0 bg-default-light rounded-b-[32px] shadow-2xl z-50 px-5 pb-5 transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="pt-3 pb-2 flex flex-col items-center relative">
            <div
              onClick={() => setIsMenuOpen(false)}
              className="w-12 h-1.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition-colors"
            />

            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute left-0 top-2 p-1 text-gray-500 hover:text-default-black transition-colors cursor-pointer"
            ></button>
          </div>

          <ul className="flex flex-col">
            {navLinksMobile.map(({ id, title, path, description, Icon }) => (
              <li key={id}>
                <NavLink
                  to={path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 py-3.5 ${
                      isActive
                        ? "text-purple-primary font-bold"
                        : "text-default-black"
                    }`
                  }
                >
                  <img src={Icon} alt="" className="w-6 h-6 shrink-0" />

                  <div className="flex flex-col">
                    <span className="text-sm">{title}</span>
                    {description && (
                      <span className="text-[11px] text-gray-400 font-normal mt-0.5">
                        {description}
                      </span>
                    )}
                  </div>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Footer menu */}
          <div className="flex items-center justify-between pt-4 pb-1 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <img
                src="src/assets/icon/header/Logo.png"
                alt="لوگو"
                className="w-8 h-8 object-contain"
              />
              <span className="font-bold text-purple-primary text-sm">
                آکادمی کد نوسی بحر
              </span>
            </div>

            <div className="flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <img
                  src="src/assets/icon/header/instagram.png"
                  alt="instagram"
                  className="w-5 h-5 hover:opacity-80 transition-opacity"
                />
              </a>
              <a href="https://t.me" target="_blank" rel="noreferrer">
                <img
                  src="src/assets/icon/header/telegram.png"
                  alt="telegram"
                  className="w-5 h-5 hover:opacity-80 transition-opacity"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResponsiveHeader;
