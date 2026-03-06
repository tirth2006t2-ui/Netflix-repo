import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Top10 from "./components/Top10.jsx";
import Reasons from "./components/Reasons.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import Divider from "./components/Divider";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Divider />
      <Top10 />
      <Reasons />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
