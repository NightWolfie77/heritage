import * as React from "react";
import Drawer from "@mui/material/Drawer";
import {
  Close,
  Facebook,
  Instagram,
  LinkedIn,
  Menu,
  PersonAddAlt1,
  Search,
  Twitter,
} from "@mui/icons-material";
import { Box, Button, IconButton, InputAdornment } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/Images/heritage-trust-bank-high-resolution-logo-white-transparent.png";
import axios from "axios";
import qs from "qs";

export default function LandingPageDrawer() {
  const [state, setState] = React.useState({
    right: false,
    left: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  // const sendSms = () => {
  //   const data = qs.stringify({
  //     from: "SAS",
  //     to: "12252542523",
  //     text: "MESSAGE-BODY",
  //     sched: new Date().toISOString(),
  //   });

  //   const config = {
  //     method: "post",
  //     url: "/api/sms", // Use the proxy path
  //     headers: {
  //       "x-api-key": "753ef1654336", // Replace with your actual API key
  //       "Content-Type": "application/x-www-form-urlencoded",
  //     },
  //     data: data,
  //   };

  //   axios(config)
  //     .then((response) => {
  //       console.log("SMS Sent:", response.data);
  //     })
  //     .catch((error) => {
  //       console.error("Error sending SMS:", error);
  //     });
  // };

  const sendSms = async (to, text, sched) => {
    try {
      const response = await fetch("http://localhost:5001/send-sms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to, text, sched }),
      });

      const data = await response.json();
      if (data.success) {
        console.log("SMS sent successfully:", data);
      } else {
        console.error("Failed to send SMS:", data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const list = (anchor) => (
    <Box
      sx={{
        // width: 300,
        // height: "100vh",
        // padding: "3vh 1vw",
        // display: "flex",
        // flexDirection: "column",
        // zIndex: "10000",
        // background: "green",
        background: "#142a5a",
        height: "100vh",
        paddingTop: "6vh",
      }}
    >
      <div className="flex flex-col w-[70vw]  md:w-[40vw]">
        {/* Left Contents */}
        <div
          className="  sm:flex sm:flex-col basis-[70%]"
          style={
            {
              // flex: ".3",
              // background: "red",
              // display: "flex",
              // flexDirection: "column",
            }
          }
        >
          <div
            className="md:p-[15%] sm:p-[10%] md:justify-start sm:justify-between"
            style={{
              flex: ".2",
              display: "flex",
              // justifyContent: "start",
              alignItems: "center",
              // paddingLeft: "15%",
              padding: "0vh 4vw",
            }}
          >
            <img src={logo} className=" w-[200px] " alt="" />
            <div
              className="md:w-[8vw] md:h-[12vh] h-[5vh] w-[10vw]  opacity-[9]"
              style={{
                // width: "8vw",
                // height: "12vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                // background: "rgb(28, 28, 143)",
              }}
              onClick={toggleDrawer(anchor, false)}
            >
              <Close
                className="ml-[4vw] md:ml-[15vw]"
                sx={{ fontSize: "35px", color: "white" }}
              />
            </div>
          </div>
          <div
            className="md:pl-[25%] sm:pl-[10%]"
            style={{
              flex: ".5",
              // background: "green",
              display: "flex",
              justifyContent: "start",
              alignItems: "start",
              flexDirection: "column",
              gap: "3vh",
              padding: "4vw",
              // paddingLeft: "25%",
            }}
          >
            <br />
            {/* <div>
              <Button
                onClick={() => {
                  sendSms(
                    "19452783403",
                    "Hello, this is a test message!",
                    "2024-12-31T23:59:00Z"
                  );
                }}
              >
                Test Mes
              </Button>
            </div> */}
            <div>
              <NavLink
                to="/"
                onClick={toggleDrawer(anchor, false)}
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                Home
              </NavLink>
            </div>
            <div>
              <NavLink
                onClick={toggleDrawer(anchor, false)}
                to="/about-us"
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                About
              </NavLink>
            </div>
            <div>
              <NavLink
                onClick={toggleDrawer(anchor, false)}
                to="/services"
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                Services
              </NavLink>
            </div>{" "}
            <div>
              <NavLink
                onClick={toggleDrawer(anchor, false)}
                to="/faq"
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                FAQ
              </NavLink>
            </div>{" "}
            <div>
              <NavLink
                onClick={toggleDrawer(anchor, false)}
                to="/contact"
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                Contact
              </NavLink>
            </div>{" "}
            <div>
              <NavLink
                onClick={toggleDrawer(anchor, false)}
                to={"/signup"}
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                Sign Up
              </NavLink>
            </div>
            <div>
              <NavLink
                onClick={toggleDrawer(anchor, false)}
                to={"/login"}
                style={{
                  color: "white",
                  fontSize: "1.2em",
                  fontWeight: "bolder",
                }}
              >
                Login
              </NavLink>
            </div>
          </div>
          <div
            className="md:pl-[25%] sm:pl-[10%]"
            style={{
              flex: ".3",
              // background: "red",
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "start",
              // paddingLeft: "25%",
              gap: "1em",
              color: "white",

              marginTop: "10vh",
            }}
          >
            <ul
              style={{
                display: "flex",
                flexDirection: "row",
                gap: ".5em",
                padding: "4vw",
              }}
            >
              <li>
                {" "}
                <Instagram sx={{ fontSize: "35px" }} />
              </li>
              <li>
                <Facebook sx={{ fontSize: "35px" }} />
              </li>
              <li>
                <Twitter sx={{ fontSize: "35px" }} />
              </li>
              <li>
                <LinkedIn sx={{ fontSize: "35px" }} />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Box>
  );

  return (
    <div>
      {["right"].map((anchor) => (
        <React.Fragment key={anchor}>
          <div
            className="md:w-[7.97vw] md:h-[6vh] md:flex md:justify-center md:items-center    lg:hidden sm:flex   sm:w-[7.97vw] sm:h-[5vh] sm:flex sm:justify-center sm:items-center"
            style={{
              // width: "7.97vw",
              // height: "10vh",
              background: "#142a5a",
              // display: "flex",
              // justifyContent: "center",
              // alignItems: "center",

              position: "absolute",
              top: "1vh",
              right: "2vw",
            }}
            onClick={toggleDrawer(anchor, true)}
          >
            <IconButton>
              <Menu className="md:text-[65px]" sx={{ color: "white" }} />
            </IconButton>
          </div>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
