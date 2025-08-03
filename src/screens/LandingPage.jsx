import React, { useEffect, useState, useRef } from "react";
import borlaImage from "../../src/assets/Images/chatting.jpg";
import borlaImage2 from "../../src/assets/Images/bankinghall.jpg";
import supportCall from "../../src/assets/Images/supportCall.jpg";
import {
  AccountBalanceWalletOutlined,
  AirplaneTicketOutlined,
  Android,
  Apple,
  CreditCardOutlined,
  CreditScoreOutlined,
  FlagOutlined,
  InsightsOutlined,
  MoneyOutlined,
  PaymentOutlined,
  PeopleAltOutlined,
  PlaceRounded,
  PublicOutlined,
  SecurityOutlined,
  SupportAgentOutlined,
  TrendingUpOutlined,
} from "@mui/icons-material";
import CountUp from "react-countup";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "react-international-phone/style.css";
import ReactPhoneInput from "react-phone-input-material-ui";
import BasicSelect from "../Components/Selects/BasicSelect";
import LanguageMenu from "../Components/Menu/Language";
import logo from "../assets/Images/heritage-trust-bank-high-resolution-logo-black-transparent.png";

import worldMapImage from "../assets/Images/wp2.png";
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
import NewsAndImpactCarousel from "../Components/Carousel/NewsAndImpactCarousel";
import Footer from "../Components/Footer/Footer";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

const AvailableTimesArray = [
  "Anytime",
  "In 30 minutes",
  "In one hour",
  "In two hours",
];

const LandingPage = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640); // Initial state
  const countUpRef = useRef(null);
  const [startCount, setStartCount] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [bestTimeToCall, setBestTimeToCall] = useState("");

  const imageRef = useRef(null);

  const nav = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);

    // Cleanup function to remove event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCount(true);

            observer.unobserve(entry.target); // Stop observing once the count has started
          }
        });
      },
      { threshold: 0.1 }
    );

    if (countUpRef.current) {
      observer.observe(countUpRef.current);
    }

    return () => {
      if (countUpRef.current) {
        observer.unobserve(countUpRef.current);
      }
    };
  }, []);

  // Image intersection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target); // Stop observing once the image is in view
          }
        });
      },
      { threshold: 0.1 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (imageRef.current) {
        observer.unobserve(imageRef.current);
      }
    };
  }, []);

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
        <title>Global Tuists Financial Services</title>
        <meta
          name="description"
          content="Explore what we have to offer at Global Tuists Financial Services"
        />

        <link rel="canonical" href="/" />

        {/* <meta
          name="robots"
          content="noindex"
        /> */}
      </Helmet>

      <div
        style={{
          backgroundColor: "#1A285F",
          minHeight: "630vh",
        }}
        className="flex flex-col"
      >
        <div
          style={{
            flex: ".2",
            background: `linear-gradient(rgba(34, 58, 102, 0.8), rgba(34, 58, 102, 0.8)), url(https://www.mddp-outsourcing.pl/wp-content/uploads/2024/06/happy-couple-signing-contract-meeting-with-their-real-estate-agent-office-scaled.jpg)`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "50% 50%",
            backgroundSize: "cover",
            // display: "grid",
            // placeContent: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
          className="pl-[10vw] pt-[10vh]"
        >
          <h1
            style={{
              color: "white",
              fontSize: "3.2em",
              lineHeight: "9vh",
              fontWeight: "600",
            }}
            className="mt-[10vh] pl-[2vw] pr-[2vw] md:mt-[0vh] md:pl-[0vw] md:pr-[0vw] "
          >
            {isMobile ? (
              "Smart way to keep \n  your money safe \n and secure"
            ) : (
              <>
                Smart way to keep your money <br />
                safe and secure{" "}
              </>
            )}
          </h1>
          <br />
          <h6
            style={{ color: "white", fontWeight: "400" }}
            className=" pl-[2vw] pr-[2vw] md:mt-[0vh] md:pl-[0vw] md:pr-[0vw] "
          >
            Transfer money with minutes and save money for your future. All of
            your desired service <br />
            in single platform.
          </h6>
          <Link to={"/signup"}>
            {" "}
            <Button
              sx={{
                backgroundColor: "#E12454",
                marginTop: 2,
                marginBottom: 2,
                width: 200,
              }}
              variant="contained"
            >
              Get Started
            </Button>
          </Link>
          <br /> <br />
          <br /> <br />
        </div>

        {/* //secondPart */}

        <div
          style={{
            flex: ".3",
            background: "#FFFFFF",
            gap: "0vh 1vw",
            padding: isMobile ? "0vh 10vw 0vh 10vw " : "",
          }}
          className="flex flex-col-reverse md:flex-row"
        >
          <div
            style={{ flex: ".5", position: "relative" }}
            className="mb-[30vh] mt-[20vh] pl-[0vw] md:pl-[50vw]  md:mb-[0vh] md:mt-[0vh] "
          >
            <img
              src={borlaImage}
              className="w-[450px] md:w-[620px]"
              // width={"520px"}
              style={{
                borderRadius: "1vw",
                position: "absolute",
                top: isMobile ? "20%" : "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>
          <div
            style={{
              flex: ".5",
              display: "grid",
              placeContent: "center",
              alignItems: "center",
            }}
            className="pr-[0vw] md:pr-[9vw]"
          >
            <h1 style={{ color: "#223A66", fontSize: "3.4em" }}>
              <>
                About Us <br />
              </>
            </h1>

            <h6 className="w-[80vw] md:w-[30vw]">
              "Global Tuists Financial Services is a pioneering non residence
              banking institution, dedicated to reshaping the banking landscape
              by bringing accessible, high-quality financial services to
              communities worldwide. We understand that financial needs are as
              diverse as the people we serve, and with branches spanning
              multiple continents, we strive to create lasting value for
              individuals, families, and businesses in every corner of the
              globe."
            </h6>
            <div>
              <Button
                onClick={() => {
                  nav("/about-us");
                }}
                sx={{
                  backgroundColor: "#E12454",
                  marginTop: 2,
                  marginBottom: 2,
                }}
                variant="contained"
              >
                More
              </Button>
            </div>
          </div>
        </div>

        {/* //End of secondPart */}
        <div
          style={{
            flex: ".2",
            display: "flex",
            flexDirection: "column",
            background: "#1A285F",
          }}
        >
          <div style={{ flex: isMobile ? ".1" : ".15" }}>
            <h1
              style={{
                color: "white",
                marginLeft: "6vw",
                fontSize: "1.5em",
                fontWeight: "800",
                marginTop: "2vh",
              }}
              className="mb-[11vh] md:mb-[0vh] "
            >
              We are currently serving
            </h1>
          </div>

          <div
            style={{
              flex: isMobile ? ".8" : ".75",
            }}
            className="flex flex-col mb-[13vh]  gap-[20vh] md:flex-row md:mb-[0vh] md:gap-[0vh] "
          >
            <div style={{ flex: ".5", position: "relative" }}>
              <Card
                sx={{
                  width: isMobile ? 370 : 530,
                  height: isMobile ? 140 : 180,
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  background: "#3B66BC",
                  color: "white",
                  transform: "translate(-50%, -50%)",
                  display: "flex",
                  padding: isMobile ? "2vh 2vw" : "1vh 2vw",
                  gap: isMobile ? "0vh 2vw" : "",
                }}
                className="text-[.75em] md:text-[1em]"
              >
                <div
                  style={{
                    flex: ".5",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <PeopleAltOutlined />
                  <h1 ref={countUpRef}>
                    {startCount && (
                      <CountUp
                        style={{ fontSize: "3em", fontWeight: "800" }}
                        start={500}
                        end={470000}
                        duration={4.75}
                      />
                    )}
                  </h1>
                  <h3> Customers </h3>
                </div>

                <div
                  style={{
                    flex: ".5",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <CreditCardOutlined />
                  <h1 ref={countUpRef}>
                    {startCount && (
                      <CountUp
                        style={{ fontSize: "3em", fontWeight: "800" }}
                        start={100000}
                        end={1765432}
                        duration={4.75}
                      />
                    )}
                  </h1>
                  <h3> Total transactions </h3>
                </div>
              </Card>
            </div>
            <div style={{ flex: ".5", position: "relative" }}>
              <Card
                className="text-[.75em] md:text-[1em]"
                sx={{
                  width: isMobile ? 370 : 530,
                  height: isMobile ? 140 : 180,
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  background: "#3B66BC",
                  color: "white",
                  transform: "translate(-50%, -50%)",
                  display: "flex",
                  padding: isMobile ? "2vh 2vw" : "1vh 2vw",
                  gap: isMobile ? "0vh 2vw" : "",
                }}
              >
                <div
                  style={{
                    flex: ".5",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <PublicOutlined />
                  <h1 ref={countUpRef}>
                    {startCount && (
                      <CountUp
                        style={{ fontSize: "3em", fontWeight: "800" }}
                        start={0}
                        end={39}
                        duration={4.75}
                      />
                    )}
                  </h1>
                  <h3> Supported Countries </h3>
                </div>

                <div
                  style={{
                    flex: ".5",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <FlagOutlined />
                  <h1 ref={countUpRef}>
                    {startCount && (
                      <CountUp
                        style={{ fontSize: "3em", fontWeight: "800" }}
                        start={0}
                        end={95}
                        duration={4.75}
                      />
                    )}
                  </h1>
                  <h3> Branches </h3>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Services */}
        <div
          style={{
            flex: ".1",
            background: "#1A285F",
            display: "flex",
            gap: "0vh 2vw",
            flexDirection: "column",
            paddingTop: "6vh",
            color: "white",
          }}
        >
          <div style={{ flex: ".1", textAlign: "center" }}>
            <h3 style={{ fontSize: "2em", fontWeight: "700" }}>
              {" "}
              Our Services{" "}
            </h3>
          </div>
          <div
            style={{
              flex: ".9",
              padding: "7vh 10vw",
              // PaddingBottom: "70vh",
              display: "flex",
              flexWrap: "wrap",
            }}
            className="gap-y-[3vh] gap-x-[4vw] md:gap-y-[1vh] md:gap-x-[4vw]"
          >
            <ServicesCard
              Header={"Money Transfer"}
              Content={
                "We offer secure and easy transfers. Transfer money to friends or family within minutes."
              }
              Icon={MoneyOutlined}
            />

            <ServicesCard
              Header={"Mobile Banking"}
              Content={
                "Access and manage your bank account and finances directly from your mobile device."
              }
              Icon={Android}
            />

            <ServicesCard
              Header={"Online Bill Payments"}
              Content={
                "Conveniently pay your bills online with just a few clicks, anywhere, anytime."
              }
              Icon={PaymentOutlined}
            />

            <ServicesCard
              Header={"Digital Wallets"}
              Content={
                "Store funds securely in a digital wallet, making payments easy and secure."
              }
              Icon={AccountBalanceWalletOutlined}
            />

            <ServicesCard
              Header={"Investment Services"}
              Content={
                "Access various investment options and grow your wealth directly from your account."
              }
              Icon={TrendingUpOutlined}
            />

            <ServicesCard
              Header={"Fraud Protection"}
              Content={
                "Get alerts and protection against suspicious activity to keep your finances safe."
              }
              Icon={SecurityOutlined}
            />

            <ServicesCard
              Header={"24/7 Customer Support"}
              Content={
                "Reach out to our support team any time of the day or night for assistance."
              }
              Icon={SupportAgentOutlined}
            />

            <ServicesCard
              Header={"Personalized Financial Insights"}
              Content={
                "Receive tailored insights and recommendations based on your spending and saving habits."
              }
              Icon={InsightsOutlined}
            />

            <ServicesCard
              Header={"Loan and Credit Management"}
              Content={
                "Easily apply for loans and manage your credit directly through our platform."
              }
              Icon={CreditScoreOutlined}
            />
          </div>
        </div>

        {/* // Map */}
        <div
          style={{
            flex: ".2",
            background: "white",
            paddingTop: "15vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography
            style={{ textAlign: "center", color: "#223A66" }}
            variant="h4"
          >
            Our news and findings
          </Typography>

          <Typography
            style={{ textAlign: "center", color: "#223A66" }}
            variant="h6"
          >
            Findings and information that show banking in a whole new light
          </Typography>

          <NewsAndImpactCarousel />
        </div>

        {/* // Our services */}
        <div
          style={{
            flex: ".2",
            background: "#142a5a",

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
            className="w-[85vw] h-[85vh] mt-[5vh] pl-[3vw] md:mt-[0vh] md:w-[40vw] md:h-[76vh]  "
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

        {/* Fixed Deposits */}
        <div
          style={{
            flex: ".01",
            background: "#142a5a",
            display: "flex",
            gap: "0vh 2vw",
            flexDirection: isMobile ? "column" : "row",
          }}
        >
          <Footer />
        </div>

        {/* Get in touch  */}

        {/* <div style={{ flex: ".5", background: "#142a5a" }}></div>
        <div style={{ flex: ".5" }}></div> */}
      </div>
    </>
  );
};

export default LandingPage;

// ServicesCard Component
const ServicesCard = ({ Header, Content, Icon }) => {
  const IconComponent = Icon;
  return (
    <Card
      sx={{
        padding: "3vh 3vw",
      }}
      className="flex flex-col w-[75vw] h-[20vh] md:w-[23vw] md:h-[25vh] "
    >
      {/* ICON AND HEADER */}
      <div style={{ flex: ".25", display: "flex" }}>
        {IconComponent && (
          <IconComponent style={{ fontSize: "2em", marginRight: ".9vw" }} />
        )}
        <h4 style={{ fontSize: "1.3em", fontWeight: "bold" }}> {Header} </h4>
      </div>
      {/* Content  */}
      <div style={{ flex: ".7", fontSize: ".9em" }}>{Content} </div>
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
