import { NavLink } from "react-router-dom";
import { useLanguageSwitcher } from "@magic-translate/react";

const LinksNavFooter = ({ title, path }) => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <li dir={isRtl ? "rtl" : "ltr"}>
      <NavLink
        to={path}
        className="text-md text-white hover:text-default-black transition-colors duration-200"
      >
        {title}
      </NavLink>
    </li>
  );
};

export default LinksNavFooter;