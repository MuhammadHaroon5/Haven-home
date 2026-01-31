import "./index.css";
import Navbar from "./Components/Navbar.jsx";
import Home from "./Components/Home";
import Logos from "./Components/HomeLogos";
import Values from "./Components/Values";
import Residences from "./Components/Residences";
import Contact from "./Components/Contact";
import GetStarted from "./Components/GetStarted";
import Footer from "./Components/Footer";

function App() {

  return (
    <div className="flex flex-col items-center justify-start w-screen h-screen overflow-x-hidden overflow-y-auto">
      <Navbar />
      <Home />
      <Logos />
      <Residences />
      <Values />
      <Contact />
      <GetStarted />
      <Footer /> 
    </div>
  );
}

export default App;
