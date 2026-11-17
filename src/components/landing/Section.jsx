const Section = ({num,children}) => {
  return (
    <section className=" w-full min-h-[600px] my-12 flex items-center justify-center">
      {num}
      {children}
    </section>
  );
};

export default Section;
