import Nav from './components/Nav';
import Hero from './components/Hero';
import Bio from './components/Bio';
import DemoReels from './components/DemoReels';
import Projects from './components/Projects';
import Published from './components/Published';
import GameJams from './components/GameJams';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChoiceNotice from './components/ChoiceNotice';

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Bio />
      <Published />
      <DemoReels />
      <Projects />
      <GameJams />
      <Services />
      <Contact />
      <Footer />
      <ChoiceNotice />
    </>
  );
}