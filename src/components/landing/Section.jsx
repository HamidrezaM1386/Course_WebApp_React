const Section = ({num,children}) => {
  return (
    <section className="w-full min-h-[600px] border-b flex items-center justify-center">
      {num}
      {children}
    </section>
  );
};

export default Section;
