import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Issues from "./components/Issues";
import Transparency from "./components/Transparency";
import CTA from "./components/CTA";
import Endorsements from "./components/Endorsements";
import Events from "./components/Events";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import "./styles/global.css";

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Issues />
      <Transparency />
      <Endorsements />
      <Events />
      <CTA />
      <FAQ />
      <Footer />
    </>
  );
}
