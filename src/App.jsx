import Navbar from "./components/Navbar/Navbar"
import Hero from "./components/Hero/Hero";
import FeatureCard from "./components/FeatureCards/FeatureCards";
import Footer from "./components/Footer/Footer";
import "./App.css";

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <FeatureCard/>
      <Footer/>
    </div>
  )
}

export default App