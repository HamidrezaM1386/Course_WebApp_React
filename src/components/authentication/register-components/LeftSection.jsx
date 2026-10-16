import purpleDarkShape from "../../../assets/icon/authentication/register-purple-dark.svg";
import purpleLightShape from "../../../assets/icon/authentication/register-purple-light.svg";
import deviceImage from "../../../assets/images/Other07-reg.webp";

const LeftSection = () => {
  return (
    <>
      <div className="hidden lg:block lg:w-[41.25%] shrink-0 relative bg-white">
        <div className="absolute top-0 left-0 aspect-[594/1024] h-[min(100%,71vw)] pointer-events-none">
          <img
            src={purpleDarkShape}
            alt=""
            className="absolute top-0 left-0 w-[95%] h-auto z-0"
          />
          <img
            src={purpleLightShape}
            alt=""
            className="absolute top-0 left-[7.5%] w-[87.7%] h-auto z-10"
          />
          <img
            src={deviceImage}
            alt="deviceImage"
            className="absolute bottom-[3%] left-[13.5%] w-[120%] max-w-none h-auto z-20"
          />
        </div>
      </div>
    </>
  );
};

export default LeftSection;
