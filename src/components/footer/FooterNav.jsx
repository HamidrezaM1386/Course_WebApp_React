import { Link } from "react-router-dom";
import navLinks from "../header/NavLinks";
import LinksNavFooter from "./LinksNavFooter";

const FooterNav = () => {
  return (
    <>
      <div className="w-full flex items-center justify-center flex-row ">
        <ul className="w-full max-w-240 h-18 bg-pink-primary rounded-2xl flex items-center justify-center gap-30">
          {navLinks.map((items) => (
            <LinksNavFooter key={items.id} title={items.title} path={items.path}/>
          ))}
        </ul>
      </div>
    </>
  );
};

export default FooterNav;
