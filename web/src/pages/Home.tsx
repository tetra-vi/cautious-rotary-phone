import Hero from "../components/Hero";
import { AgentLab, Capabilities, Contact, Insights, Method, Studio, Testimonials, Trust, Work } from "../components/Sections";
import { usePageMeta } from "../lib/meta";

export default function Home() {
  usePageMeta(
    "",
    "Tetra VI designs and builds AI agents, machine learning models and intelligent automation that turn your data into decisions and your workflows into outcomes."
  );
  return (
    <>
      <Hero />
      <Trust />
      <Capabilities />
      <Method />
      <AgentLab />
      <Studio />
      <Work />
      <Insights />
      <Testimonials />
      <Contact />
    </>
  );
}
