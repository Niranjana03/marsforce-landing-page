import "./Footer.scss";
import logo from "../../assets/logo.png";
import instagram from "../../assets/instagram.svg";
import linkedin from "../../assets/linkedin.svg";
import twitter from "../../assets/twitter.svg";
import facebook from "../../assets/facebook.svg";

const Footer = () => {
  return (
    <footer className="Footer">
      <div className="FooterContainer">
        <div className="FooterBrand">
          <img src={logo} alt="Mars Force" className="FooterLogo" />

          <div className="SocialIcons">
            <img src={facebook} alt="Facebook" />
            <img src={instagram} alt="Instagram" />
            <img src={twitter} alt="Twitter" />
            <img src={linkedin} alt="LinkedIn" />
          </div>
        </div>

        <div className="FooterColumn">
          <h3>Company</h3>

          <ul>
            <li>Home</li>
            <li>Who We Are</li>
            <li>Our Vision</li>
            <li>Our Mission</li>
            <li>Our Promise</li>
            <li>Careers</li>
          </ul>
        </div>

        <div className="FooterColumn">
          <h3>Solutions</h3>

          <ul>
            <li>The Distributor</li>
            <li>Our Value Proposition</li>
            <li>Commercial Segments</li>
          </ul>
        </div>

        <div className="FooterColumn">
          <h3>Trust & Support</h3>

          <ul>
            <li>Trusted By</li>
            <li>Why Choose Us</li>
            <li>FAQ</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
