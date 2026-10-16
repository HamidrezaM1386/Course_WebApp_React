import BlogSlider from "../../components/landing/BlogSlider";
import CourseSlider from "../../components/landing/CourseSlider";
import Section from "../../components/landing/Section";
import Hero from "./Hero";
import MiniInformation from "./MiniInformation";
const Landing = () => {
  return (
    <div className="w-full border-2 border-red-500">
      <section>
        <Hero />
      </section>
      <section className="mt-80">
        <MiniInformation />
      </section>
      <Section num="3" />
      <Section num="4" />
      <Section>
        <CourseSlider />
      </Section>
      <Section>
        <BlogSlider/>
      </Section>
      <Section num="7" />
    </div>
  );
};

export default Landing;
