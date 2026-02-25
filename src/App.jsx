import config from '../config.json';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar config={config} />
      <Hero config={config} />
      <About config={config} />
      <Services config={config} />
      <Contact config={config} />
      <Footer config={config} />
    </>
  );
}
