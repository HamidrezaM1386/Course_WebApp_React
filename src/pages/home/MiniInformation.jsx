import stIcon from "../../assets/icon/landing/1stIcon.png";
import CupIcon from "../../assets/icon/landing/CupIcon.png";
import TundarIcon from "../../assets/icon/landing/TundarIcon.png";
const items = [
  { num: "10+", label: "دوره آموزشی تخصصی" },
  { num: "15+", label: "سال تجربه" },
  { num: "10+", label: "   دانشجو متخصص" },
  { num: "10+", label: "   دانشجو متخصص" },
];

const MiniInformation = () => {
  return (
    <section dir="rtl" className=" w-full hidden md:block">
      <div className="relative mx-auto grid max-w-7xl grid-cols-4 px-6 pb-10 pt-0 -mt-60">
        {items.map((items, i) => (
          <div key={i} className="flex flex-col items-center gap-2 text-center">
            <span className="text-2xl font-extrabold text-[#6246DF] lg:text-4xl">
              {items.num}
            </span>
            <p className="text-sm font-bold text-[#57606B] lg:text-base">
              {" "}
              {items.label}
            </p>
          </div>
        ))}
        <img
          src={stIcon}
          alt=""
          className=" absolute right-[28%] top-2 w-[4%] translate-x-1/2 -translate-y-2/2"
        />
        <img
          src={CupIcon}
          alt=""
          className=" absolute right-[74%]  w-[4%] translate-x-1/2 -translate-y-2/2"
        />
         <img
          src={TundarIcon}
          alt=""
          className=" absolute right-[49%]  w-[4.5%] translate-x-1/2 translate-y-9/7"
        />
      </div>
    </section>
  );
};

export default MiniInformation;
