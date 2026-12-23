import About from "./computer/About";
import Team from "./computer/Team";
import FAQ from "./computer/FAQ";

const Hero: React.FC = () => {
  return (
    <main className="mt-[250vw] min-h-screen bg:mt-[60vw]">
      {/* The visible title is drawn into the page artwork, this is its text version */}
      <h1 className="sr-only">The Yard of Horror (TYOH)</h1>
      <About />
      <Team />
      <FAQ />
    </main>
  );
};

export default Hero;
