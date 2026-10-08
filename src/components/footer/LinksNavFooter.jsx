import { NavLink } from "react-router-dom";

const LinksNavFooter = ({ title, path }) => {
  return (
    <li>
      <NavLink
        to={path}
        className="text-md text-default-light hover:text-default-black transition-colors duration-200 "
      >
        {title}
      </NavLink>
    </li>
  )
}

export default LinksNavFooter;