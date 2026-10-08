import Navbar from "./Navbar";
import ResponsiveHeader from "./ResponsiveHeader";

const Header = () => {
  return (
    <header className="fixed z-50 w-full">
      <div className="hidden md:block">
        <Navbar />
      </div>

      <div className="md:hidden">
        <ResponsiveHeader />
      </div>
    </header>
  );
};

export default Header;
