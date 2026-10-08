import FooterIntro from "./FooterTop";
import FooterNav from "./FooterNav";
import FooterTop from "./FooterTop";
import FooterBottom from "./FooterBottom";

const FooterCart = () => {
  return (
    <>
      <div
        className="w-full h-100 max-w-360 mx-auto 
        py-15 flex flex-col justify-center items-center gap-5
        bg-default-light shadow-3xl rounded-3xl
      "
      >
        <FooterTop/>
        <FooterNav/>
        <FooterBottom/>
      </div>
    </>
  );
};

export default FooterCart;
