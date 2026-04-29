import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import WorkAreas from "./components/WorkAreas";
import Latest from "./components/Latest";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import SustainChange from "./components/SustainChange";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Impact />
      <WorkAreas />
      <SustainChange />
      <CTA />
      <Latest />
      <Footer />
    </>
  );
}

export default App;