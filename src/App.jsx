
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Templates from "./pages/Templates";
import Tools from "./pages/Tools";
import About from "./pages/About";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import SEO from "./components/SEO";



function App() {
  return (
    <>
      <SEO />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/about" element={<About />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
