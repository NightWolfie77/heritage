import React, { useEffect, useState } from "react";
import backgroundImage from "../assets/Images/workersBg.jpg";
import { Button, Card, TextField, Typography } from "@mui/material";
import Footer from "../Components/Footer/Footer";
import {
  AccountBalanceWalletOutlined,
  EmailOutlined,
  LocationOnOutlined,
  Send,
  SupportAgentOutlined,
} from "@mui/icons-material";
import "react-international-phone/style.css";
import ReactPhoneInput from "react-phone-input-material-ui";
import BasicSelect from "../Components/Selects/BasicSelect";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const AvailableTimesArray = [
    "Anytime",
    "In 30 minutes",
    "In one hour",
    "In two hours",
    "In ten hours",
  ];

  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [bestTimeToCall, setBestTimeToCall] = useState("");

  const sendEmail = async (emailContent, emailTemplateId) => {
    emailjs
      .send("service_dll4ogz", emailTemplateId, emailContent, {
        publicKey: "LRNolvvwplhdNwnkJ",
      })
      .then(
        () => {
          // alert("message sent successfully");
          Swal.fire({
            icon: "success",
            title: "Callback requested successfully",
            customClass: {
              container: "custom-swal-container",
            },
          });
        },
        (error) => {
          Swal.fire({
            icon: "error",
            title: "Error sending callback message",
            customClass: {
              container: "custom-swal-container",
            },
          });
          console.error(error.text);
        }
      );
  };

  const handleCallBackMessageSent = async () => {
    console.log({ phoneNumber, fullName, bestTimeToCall });
    try {
      if (phoneNumber === "" || fullName === "" || bestTimeToCall === "") {
        Swal.fire({
          icon: "warning",
          title: "All fields are required",
          customClass: {
            container: "custom-swal-container",
          },
        });

        return;
      }
      const EmailContent = {
        fullname: fullName,
        time_to_call: bestTimeToCall,
        telephone: phoneNumber,
      };

      await sendEmail(EmailContent, "template_uuz00bo");
      setFullName("");
      setBestTimeToCall("");
      setPhoneNumber("");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <Helmet>
        <title>Contact Us</title>
        <meta
          name="description"
          content="Get in touch with our support team for assistance, questions, or feedback on our services."
        />

        <link rel="canonical" href="/contact" />

        {/* <meta
          name="robots"
          content="noindex"
        /> */}
      </Helmet>

      <div
        className={"h-[350vh] md:h-[230vh]"}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <div style={{ flex: ".05" }} className="mb-[0vh] md:mb-[0vh]"></div>

        <div
          style={{
            flex: ".15",
            background: `linear-gradient(rgba(34, 58, 102, 0.8), rgba(34, 58, 102, 0.8)), url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "50% 50%",
            display: "grid",
            placeContent: "center",
          }}
        >
          <Typography style={{ color: "white" }} variant="h3" gutterBottom>
            Contact Us
          </Typography>
        </div>
        <div
          style={{
            flex: ".2",
            //   display: "flex",
            gap: "3vw",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
          }}
          className="flex flex-col md:flex-row md:pt-[0vh]  pt-[2vh] "
        >
          <ServicesCard
            Header={"Call Us"}
            Content={"+41 044 892 5463 +1(309) 414 0675"}
            Icon={SupportAgentOutlined}
          />

          <ServicesCard
            Header={"Email US"}
            Content={"support@heritagetrustfinancialservices.com"}
            Icon={EmailOutlined}
          />

          <ServicesCard
            Header={"Location (HQ)"}
            Content={"Höhenweg 56, Bern, Switzerland"}
            Icon={LocationOnOutlined}
          />
        </div>

        <div style={{ flex: ".4", display: "grid", placeContent: "center" }}>
          <div
            style={{
              flex: ".2",
              // background: "#142a5a",

              //   display: "flex",
              //   gap: "0vh 2vw",
              //   flexDirection: "column",
              position: "relative",
              display: "grid",
              placeContent: "center",
            }}
          >
            <div
              style={{
                paddingRight: "10vw",
                // top: "7%",
                // left: "32%",
                borderRadius: "1vw",
                // position: "absolute",
                background: "#F6F6F6",
                display: "flex",
                // placeContent: "center",
              }}
              className="w-[85vw] h-[70vh] mt-[5vh] pl-[3vw] md:mt-[0vh] md:w-[40vw] md:h-[70vh]  "
            >
              <div style={{ flex: ".23" }}></div>
              <div style={{ flex: ".77", paddingTop: "4vh" }}>
                <h3 style={{ fontSize: "2em", fontWeight: "700" }}>
                  {" "}
                  Request A Call Back from Global Tuists Finance{" "}
                </h3>

                <h5>
                  {" "}
                  Get expert assistance with a call-back from our team, ready to
                  answer all your banking questions and provide personalized
                  support."
                </h5>

                <TextField
                  id="Fullname"
                  label="Fullname"
                  variant="outlined"
                  required
                  type="text"
                  // value={inputID}
                  sx={{ marginTop: "3vh" }}
                  onChange={(e) => {
                    setFullName(e.target.value);
                  }}
                  className="w-[70vw] md:w-[30vw]"
                  // {...register("email", { required: true })}
                />
                <PhoneField
                  defaultValue=""
                  onChange={(e) => {
                    setPhoneNumber(e);
                  }}
                />

                <BasicSelect
                  label="Best time to call"
                  itemsArray={AvailableTimesArray}
                  classWidth="30vw"
                  onChange={(e) => {
                    setBestTimeToCall(e);
                  }}
                  inputStyle={{ marginTop: "3vh" }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  // disable={submitBtnEnabler}
                  onClick={handleCallBackMessageSent}
                  sx={{
                    height: 40,
                    // width: 360,
                    display: "flex",
                    marginTop: "3vh",
                  }}
                  className="w-[70vw] md:w-[30vw] "
                >
                  Request Callback
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div style={{ flex: ".2", background: "#142a5a" }}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Contact;

const ServicesCard = ({ Header, Content, Icon }) => {
  const IconComponent = Icon;
  return (
    <Card
      sx={{
        // width: "18vw",
        height: "18vh",
        display: "flex",
        flexDirection: "column",
        padding: "3vh 2vw",
        paddingRight: "4vw",
        fontSize: "1em",
      }}
      className="w-[79vw] md:w-[25vw]"
    >
      {/* ICON AND HEADER */}
      <div style={{ flex: ".25", display: "flex" }}>
        {IconComponent && (
          <IconComponent
            style={{ fontSize: "2em", marginRight: ".9vw", color: "#1876D2" }}
          />
        )}
        <h4 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1876D2" }}>
          {" "}
          {Header}{" "}
        </h4>
      </div>
      {/* Content  */}
      <div style={{ fontSize: ".95em", flex: ".7" }}>{Content} </div>
    </Card>
  );
};

function PhoneField({ defaultCountry, onChange, classes, defaultValue }) {
  // Initialize state to hold the phone number value
  const [phoneNumber, setPhoneNumber] = useState(defaultValue);

  // Handle phone number change
  const handlePhoneChange = (value) => {
    setPhoneNumber(value);
    // Call the onChange function passed from the parent component, if provided
    if (onChange) {
      onChange(value);
    }
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);

    // Cleanup function to remove event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <React.Fragment>
      {/* Render ReactPhoneInput with default value and onChange handler */}
      <ReactPhoneInput
        value={phoneNumber} // Set the value to the state variable
        onChange={handlePhoneChange} // Handle phone number change
        component={TextField}
        fullWidth
        defaultCountry={defaultCountry || "gh"}
        dropdownClass="custom-dropdown-class"
        style={{ width: isMobile ? "70vw" : "30vw", marginTop: "3vh" }}
      />
    </React.Fragment>
  );
}
