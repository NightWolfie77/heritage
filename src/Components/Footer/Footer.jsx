import React from "react";

import {
  alpha,
  Button,
  Divider,
  FormControl,
  IconButton,
  InputAdornment,
  InputBase,
  InputLabel,
  styled,
  TextField,
  Typography,
  Card,
} from "@mui/material";
import {
  Email,
  Facebook,
  LinkedIn,
  Phone,
  Place,
  Send,
  Twitter,
  YouTube,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const BootstrapInput = styled(InputBase)(({ theme }) => ({
    "label + &": {
      marginTop: theme.spacing(3),
    },
    "& .MuiInputBase-input": {
      borderRadius: 4,
      position: "relative",
      backgroundColor: "#F3F6F9",
      border: "1px solid",
      borderColor: "#E0E3E7",
      fontSize: 16,
      width: "auto",
      padding: "10px 12px",
      transition: theme.transitions.create([
        "border-color",
        "background-color",
        "box-shadow",
      ]),
      // Use the system font instead of the default Roboto font.
      fontFamily: [
        "-apple-system",
        "BlinkMacSystemFont",
        '"Segoe UI"',
        "Roboto",
        '"Helvetica Neue"',
        "Arial",
        "sans-serif",
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(","),
      "&:focus": {
        boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
        borderColor: theme.palette.primary.main,
      },
      ...theme.applyStyles("dark", {
        backgroundColor: "#1A2027",
        borderColor: "#2D3843",
      }),
    },
  }));

  const nav = useNavigate();

  return (
    <div
      style={{
        // background: `linear-gradient(#060315, #4a4e69), url(${worldMapImage})`,
        width: "100%",
        // height: "50vh",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "50% 50%",

        display: "flex",
        flexDirection: "column",
      }}
      className="h-[125vh]  md:h-[55vh] pt-[7vh] pl-[8vw] pb-[7vh] pr-[8vw] md:pt-[7vh] md:pl-[18vw] md:pb-[7vh] md:pr-[18vw] "
    >
      {/* <img
      src={worldMapImage}
      style={{
        width: "450px",
        opacity: "0.2",
        // textTransform: "scale(1.5)",
        position: "absolute",
      }}
    /> */}

      {/* Menu Area */}
      <div
        className="flex flex-col md:flex-row gap-[2vh] md:gap-[0vh]"
        style={{ flex: ".8", fontSize: ".5em" }}
      >
        <div style={{ flex: ".34", padding: "1vw" }}>
          <Typography style={{ color: "white" }} variant="h6" component="h6">
            Address
          </Typography>

          <br />
          <Button
            sx={{
              color: "white",
              textTransform: "none",
              textAlign: "left",
              justifyContent: "flex-start",
            }}
            startIcon={<Place />}
            variant="text"
          >
            Höhenweg 56, Bern, Switzerland
          </Button>

          <Button
            sx={{
              color: "white",
              textTransform: "none",
              justifyContent: "flex-start", // Aligns content to the left
              textAlign: "left", // Ensures text inside is left-aligned
              width: "100%", // Make button full-width if needed
            }}
            startIcon={<Phone />}
            variant="text"
          >
            +41 044 892 5463 , +1 (309) 414 0675
          </Button>
          <br />

          <Button
            sx={{ color: "white", textTransform: "none" }}
            startIcon={<Email />}
            variant="text"
          >
            support@heritagetrustfinancialservices.com
          </Button>

          <div style={{ display: "flex", gap: ".2vw" }}>
            <IconButton>
              {" "}
              <Twitter sx={{ color: "white" }} />{" "}
            </IconButton>
            <IconButton>
              {" "}
              <Facebook sx={{ color: "white" }} />{" "}
            </IconButton>
            <IconButton>
              {" "}
              <YouTube sx={{ color: "white" }} />{" "}
            </IconButton>
            <IconButton>
              {" "}
              <LinkedIn sx={{ color: "white" }} />{" "}
            </IconButton>
          </div>
        </div>

        {/* <div style={{ flex: ".25", padding: "1vw" }}>
          <Typography style={{ color: "white" }} variant="h6" component="h6">
            Services
          </Typography>

          <br />
          <Button sx={{ color: "white", textTransform: "none" }} variant="text">
            Air freight
          </Button>
          <br />
          <Button sx={{ color: "white", textTransform: "none" }} variant="text">
            Sea freight
          </Button>
          <br />

          <Button sx={{ color: "white", textTransform: "none" }} variant="text">
            Road freight
          </Button>
          <br />
          <Button sx={{ color: "white", textTransform: "none" }} variant="text">
            Logistics solutions
          </Button>
        </div> */}

        <div style={{ flex: ".33", padding: "1vw" }}>
          <Typography style={{ color: "white" }} variant="h6" component="h6">
            Quick Links
          </Typography>

          <br />
          <Button
            onClick={() => {
              nav("/about-us");
            }}
            sx={{ color: "white", textTransform: "none" }}
            variant="text"
          >
            About us
          </Button>
          <br />
          <Button
            onClick={() => {
              nav("/contact");
            }}
            sx={{ color: "white", textTransform: "none" }}
            variant="text"
          >
            Contact Us
          </Button>
          <br />

          <Button
            onClick={() => {
              nav("/services");
            }}
            sx={{ color: "white", textTransform: "none" }}
            variant="text"
          >
            Our services
          </Button>
          <br />
          <Button
            onClick={() => {
              nav("/faq");
            }}
            sx={{ color: "white", textTransform: "none" }}
            variant="text"
          >
            FAQs &nbsp; &nbsp;
          </Button>
        </div>

        <div style={{ flex: ".33", padding: "1vw" }}>
          <Typography style={{ color: "white" }} variant="h6" component="h6">
            News Letter
          </Typography>
          <br />
          <Typography
            style={{ color: "white" }}
            variant="body1"
            component="div"
          >
            Subscribe to get all our latest news on the freight industry
          </Typography>

          <br />
          <FormControl variant="standard">
            <InputLabel
              style={{ color: "white" }}
              shrink
              htmlFor="bootstrap-input"
            >
              Email
            </InputLabel>
            <BootstrapInput
              className="w-[50vw] md:w-[18vw]"
              // sx={{ width: "vw" }}
              defaultValue=""
              id="bootstrap-input"
              endAdornment={
                <InputAdornment position="end">
                  <Button variant="contained" endIcon={<Send />}>
                    Sign Up
                  </Button>
                </InputAdornment>
              }
            />
          </FormControl>
        </div>
      </div>
      <Divider />
      {/* Company Details Area */}
      <div style={{ flex: ".2", color: "white" }}>
        &copy; 2024 Global Tuists Financial Services, All Rights Reserverd{" "}
      </div>
    </div>
  );
};

export default Footer;
