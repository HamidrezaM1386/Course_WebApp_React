import stIcon from "../../assets/icon/landing/1stIcon.png";
import CupIcon from "../../assets/icon/landing/CupIcon.png";
import TundarIcon from "../../assets/icon/landing/TundarIcon.png";
import { useLanguageSwitcher, T } from "@magic-translate/react";

const items = [
  { num: "10+", label: "دوره آموزشی تخصصی" },
  { num: "15+", label: "سال تجربه" },
  { num: "10+", label: "دانشجو متخصص" },
  { num: "10+", label: "دانشجو متخصص" },
];

const MiniInformation = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="hidden w-full md:block translate-y-20"
    >
      <div
        className={`
          relative mx-auto grid w-full max-w-[2000px]
          grid-cols-4 items-center
          px-6 pb-10 pt-0
          -mt-60
          md:-mt-44
          lg:-mt-52
          xl:-mt-60

          min-[1440px]:-mt-[clamp(240px,calc(240px+(100vw-1440px)*0.0962),290px)]
          min-[1440px]:px-[clamp(80px,calc(80px+(100vw-1440px)*0.1154),140px)]
          min-[1440px]:pb-[clamp(40px,calc(40px+(100vw-1440px)*0.0385),60px)]
        `}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="
              flex min-w-0 flex-col items-center
              gap-2 text-center
              min-[1440px]:gap-[clamp(8px,calc(8px+(100vw-1440px)*0.014),15px)]
            "
          >
            <span
              className="
                          font-[KalamehNumberBold]

                text-2xl font-extrabold text-[#6246DF]
                lg:text-4xl
                min-[1440px]:text-[clamp(36px,calc(36px+(100vw-1440px)*0.028),54px)]
              "
            >
              {item.num}
            </span>

            <p
              className="
                text-sm font-bold text-[#57606B]
                lg:text-base
                min-[1440px]:text-[clamp(16px,calc(16px+(100vw-1440px)*0.012),23px)]
              "
            >
              <T>{item.label}</T>
            </p>
          </div>
        ))}

        {/* FIRST ICON */}
        <img
          src={stIcon}
          alt=""
          className="
            pointer-events-none absolute
            right-[28%] top-2
            w-[4%] -translate-y-1/2 translate-x-1/2
            min-[1440px]:w-[clamp(58px,calc(58px+(100vw-1440px)*0.027),75px)]
            min-[1440px]:right-[28%]
          "
        />

        {/* CUP ICON */}
        <img
          src={CupIcon}
          alt=""
          className="
            pointer-events-none absolute
            right-[74%] top-2
            w-[4%] -translate-y-1/2 translate-x-1/2
            min-[1440px]:w-[clamp(58px,calc(58px+(100vw-1440px)*0.027),75px)]
            min-[1440px]:right-[74%]
          "
        />

        {/* THUNDER ICON */}
        <img
          src={TundarIcon}
          alt=""
          className="
            pointer-events-none absolute
            right-[49%] top-1/2
            w-[4.5%] translate-x-1/2 translate-y-1/2
            min-[1440px]:w-[clamp(65px,calc(65px+(100vw-1440px)*0.033),85px)]
            min-[1440px]:right-[49%]
          "
        />
      </div>
    </section>
  );
};

export default MiniInformation;
