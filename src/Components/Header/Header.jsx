import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import LanguageMenu from "../Menu/Language";
import logo from "../../assets/Images/heritage-trust-bank-high-resolution-logo-black-transparent.png";
import LandingPageDrawer from "../Drawers/LandingPageDrawer";

const Header = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);

    // Cleanup function to remove event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        zIndex: "1000",
        width: "100%",
        background: "white",
        height: "10vh",
        display: "flex",
        gap: "3vw",
        padding: "3vh 10vw",
      }}
    >
      {isMobile ? (
        <>
          <img
            src={logo}
            style={{ width: "180px", height: "35px", marginRight: "2vw" }}
          />

          <LandingPageDrawer />
        </>
      ) : (
        <>
          {/* <h1 style={{ marginRight: "9vw" }}> LOGO </h1> */}
          <img
            src={logo}
            style={{ width: "180px", height: "35px", marginRight: "2vw" }}
          />
          <div>
            <NavLink
              to="/"
              style={{ background: "white", fontWeight: "bolder" }}
            >
              Home
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/about-us"
              style={{ background: "white", fontWeight: "bolder" }}
            >
              About
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/services"
              style={{ background: "white", fontWeight: "bolder" }}
            >
              Services
            </NavLink>
          </div>{" "}
          <div>
            <NavLink
              to="/faq"
              style={{ background: "white", fontWeight: "bolder" }}
            >
              FAQ
            </NavLink>
          </div>{" "}
          <div>
            <NavLink
              to="/contact"
              style={{ background: "white", fontWeight: "bolder" }}
            >
              Contact
            </NavLink>
          </div>{" "}
          <div>
            <NavLink
              to={"/signup"}
              style={{ background: "white", fontWeight: "bolder" }}
            >
              SignUp
            </NavLink>
          </div>
          <div>
            <NavLink
              to={"/login"}
              style={{ background: "white", fontWeight: "bolder" }}
            >
              Login
            </NavLink>
          </div>
          <div>
            <LanguageMenu />
          </div>
        </>
      )}
    </div>
  );
};

export default Header;
