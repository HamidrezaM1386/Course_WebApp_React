import Section from "./Section";
import BlogSlider from "../../components/landing/BlogSlider";
import CourseSlider from "../../components/landing/CourseSlider";
import Theacheers from "../../components/landing/Theacheers";
import Hero from "./Hero";
import MiniInformation from "./MiniInformation";
import Services from "./Services";
import Objectives from "./Objectives";
const Landing = () => {
  return (
    <>
      <div className="w-full">
        <Section>
          <Hero />
        </Section>
        <Section className="mt-80 min-h-[300px]">
          <MiniInformation />
        </Section>
        <Section>
          <Services />
        </Section>
        <Section className="">
          <Objectives />
        </Section>
        <section className="w-full flex items-center justify-center !mt-0 !pt-0">
          <CourseSlider />
        </section>
        <Section>
          <BlogSlider />
        </Section>
        <Section>
          <Theacheers />
        </Section>
      </div>
    </>
  );
};

export default Landing;
