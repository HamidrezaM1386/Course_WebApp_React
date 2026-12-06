import { useLanguageSwitcher } from "@magic-translate/react";

const FooterTop = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex items-center justify-start gap-2 flex-row"
    >
      <div className="flex items-center justify-center gap-5 flex-row mx-5">
        <img
          src="src/assets/icon/header/Logo.png"
          alt=""
          className="w-[46px] h-[48px]"
        />

        <h1 className="font-bold text-[28px] lg:text-[32px] text-default-black">
          {isRtl ? "آکادمی کد نویسی بحر" : "Bahr Coding Academy"}
        </h1>
      </div>

      <p className="flex-1 max-w-[970px] text-sm leading-6 text-default-black text-justify line-clamp-4 mx-10">
        {isRtl
          ? "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد، کتاب‌های زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می‌طلبد."
          : "Lorem Ipsum is placeholder text commonly used in the printing and typesetting industry. It has been used by graphic designers to demonstrate the visual form of documents and layouts. It helps show how text will appear in different columns, rows, and page formats."}
      </p>
    </div>
  );
};

export default FooterTop;