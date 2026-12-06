import { NavLink } from "react-router-dom";
import { T } from "@magic-translate/react";

const LinkNav = ({ title, path }) => {
  return (
    <li>
      <NavLink
        to={path}
        className={({ isActive }) =>
         ` transition-colors duration-200 pb-1.5 border-b-[2.5px] text-sm lg:text-base ${
            isActive
              ? "text-purple-primary font-bold border-purple-primary"
              : "text-default-black font-medium border-transparent hover:text-purple-primary"
          }`
        }
      >
        <T>{title}</T>
      </NavLink>
    </li>
  );
};

export default LinkNav;