const LeftSection = ({ image }) => {
  return (
    <>
      <div className="hidden bg-left-section-authentication lg:w-[41.25%] shrink-0 relative lg:flex items-center justify-center">
        <img
          src={image}
          alt="deviceImage"
          className="absolute w-[101%] h-auto max-w-none left-[22%]"
        />
      </div>
    </>
  );
};

export default LeftSection;
