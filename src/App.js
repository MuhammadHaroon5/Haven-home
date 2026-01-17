import "./App.css";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Logos from "./Components/HomeLogos";
import Values from "./Components/Values";
import Residences from "./Components/Residences";
import Contact from "./Components/Contact";
import GetStarted from "./Components/GetStarted";
import Footer from "./Components/Footer";
import reveal from "./Data/Reveal"


function App() {
  window.addEventListener("scroll",reveal)
  
  return (
    <>
      <div className="container-fluid bg-dark">
        <div className="container">
          <Navbar />
        </div>
        <div className="container">
          <Home />
        </div>
      </div>
      <Logos />
      <Residences />
      <Values />
      <Contact />
      <GetStarted />
      <Footer />
    </>
  );
}

export default App;
