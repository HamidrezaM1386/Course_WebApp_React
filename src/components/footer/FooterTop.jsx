const FooterTop = () => {
  return (
    <>
      <div className="w-full flex items-center justify-start gap-2 flex-row">
        <div className="flex items-center justify-center gap-5 flex-row mr-5">
            <img src="src/assets/icon/header/Logo.png" alt="" className="w-[46px] h-[48]"/>
            <h1 className="font-bold text-[28px] lg:text-[32px] text-default-black">آکادمی کد نویسی بحر</h1>
        </div>
        <p className="flex-1 max-w-[970px] text-sm leading-6 text-default-black text-justify line-clamp-4 mr-10">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی  کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد</p>
      </div>
    </>
  );
};

export default FooterTop;
