import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageProvider";

const LinkNav = ({ titleKey, path }) => {
  const { t } = useLanguage();

  return (
    <li>
      <NavLink to={path}>
        {t(titleKey)}
      </NavLink>
    </li>
  );
};

export default LinkNav;