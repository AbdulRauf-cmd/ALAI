import { useTheme } from "@/context/ThemeContext";
import Navbar    from "@/components/layout/Navbar";
import Footer    from "@/components/layout/Footer";
import WaveCanvas from "@/components/ui/WaveCanvas";
import Particles  from "@/components/ui/Particles";
import Hero      from "@/components/sections/Hero";
import About     from "@/components/sections/About";
import Services  from "@/components/sections/Services";
import Projects  from "@/components/sections/Projects";
import Process   from "@/components/sections/Process";
import WhyUs     from "@/components/sections/WhyUs";
import Team      from "@/components/sections/Team";
import Contact   from "@/components/sections/Contact";

export default function App() {
  const { T } = useTheme();

  return (
    <div className={`min-h-screen ${T.bg} ${T.text} font-body`}>
      {/* Fixed backgrounds */}
      <WaveCanvas />
      <Particles />

      {/* Layout */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <WhyUs />
        <Team />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
