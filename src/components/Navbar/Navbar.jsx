import logo from "../../assets/logo.png";
import "../Navbar/Navbar.scss";

const Navbar = () => {
  return (
    <nav className="Navbar">
      <div className="NavbarLogo">
        <img src={logo} alt="Marsforce Logo" />
      </div>

      <div className="NavbarRight">
        <ul className="NavbarLinks">
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>FAQ</li>
          <li>Careers</li>
        </ul>

        <button className="NavbarButton">Contact Us</button>
      </div>
    </nav>
  );
};

export default Navbar;


