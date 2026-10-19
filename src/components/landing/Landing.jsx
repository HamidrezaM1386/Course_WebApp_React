import Section from "./Section";
import Hero from "./Hero";
import MiniInformation from "./MiniInformation";
import Services from "./Services";
import Objectives from "./Objectives";
const Landing = () => {
  return (
    <div className="w-full border-2 border-red-500">
      <Section num="">
        <Hero />
      </Section>
      <Section num="">
        <MiniInformation />
      </Section>
      <Section num="3" >
        <Services/>
        </Section>
      <Section num="4">
        <Objectives/>
         </Section>
      <Section num="5" />
      <Section num="6" />
      <Section num="7" />
    </div>
  );
};

export default Landing;
