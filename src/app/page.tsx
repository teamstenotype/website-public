import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import BeyondPlugin from "@/components/BeyondPlugin";
import WhereWeFit from "@/components/WhereWeFit";
import BusinessModel from "@/components/BusinessModel";
import WhyNow from "@/components/WhyNow";
import ProvenTech from "@/components/ProvenTech";
import Founder from "@/components/Founder";
import FooterCTA from "@/components/FooterCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Pricing />
        <BeyondPlugin />
        <WhereWeFit />
        <BusinessModel />
        <WhyNow />
        <ProvenTech />
        <Founder />
        <FooterCTA />
      </main>
    </>
  );
}
