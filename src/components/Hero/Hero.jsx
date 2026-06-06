import "./Hero.scss";
import heroVideo from "../../../public/hero-video.mp4"
import callIcon from "../../assets/call.png"
import frameIcon from "../../assets/Frame.png"

const Hero = () => {
  return (
    <section className="Hero">
      {/* Background Video */}
      <video className="HeroVideo" autoPlay muted loop playsInline>
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="Overlay"></div>

      {/* Content */}
      <div className="HeroContent">
        <h1>
          Powering India's LPG distributors
          <br />
          with <span>smart technology</span>
        </h1>

        <p>
          AI-powered LPG distribution, smart refill prediction, and automated
          delivery — all in one unified platform.
        </p>

        <div className="HeroButtons">
          <button className="DemoBtn">
            Book a Demo
            <img src={frameIcon} alt="Frame" className="FrameIcon" />
          </button>

          <button className="TeamBtn">
            <img src={callIcon} alt="Call" className="CallIcon" />
            Talk to Our Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
