import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { FeatureGrid } from "./components/FeatureGrid";
import { SkillExchange } from "./components/SkillExchange";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FeatureGrid />
        <SkillExchange />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
