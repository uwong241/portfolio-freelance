import { I18nProvider } from './i18n';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Homelab from './sections/Homelab';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <I18nProvider>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Homelab />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  );
}
