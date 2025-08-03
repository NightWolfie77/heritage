import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Fade from "@mui/material/Fade";
import backgroundImage from "../assets/Images/workersBg.jpg";
import Footer from "../Components/Footer/Footer";
import { Card } from "@mui/material";
import {
  AccountBalanceWalletOutlined,
  Android,
  CreditScoreOutlined,
  InsightsOutlined,
  MoneyOutlined,
  PaymentOutlined,
  SecurityOutlined,
  SupportAgentOutlined,
  TrendingUpOutlined,
} from "@mui/icons-material";
import { Helmet } from "react-helmet-async";

const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>About Us</title>
        <meta
          name="description"
          content="Learn about Global Tuists Financial Services, our mission, values, and commitment to offering reliable financial solutions worldwide."
        />

        <link rel="canonical" href="/about-us" />

        {/* <meta
          name="robots"
          content="noindex"
        /> */}
      </Helmet>

      <div
        style={{ height: "190vh", display: "flex", flexDirection: "column" }}
      >
        <div style={{ flex: ".1" }} className="mb-[10vh] md:mb-[0vh]"></div>
        <div
          style={{
            flex: ".25",
            background: `linear-gradient(rgba(34, 58, 102, 0.8), rgba(34, 58, 102, 0.8)), url(${backgroundImage})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "50% 50%",
            backgroundSize: "cover",
            display: "grid",
            placeContent: "center",
          }}
        >
          <Typography style={{ color: "white" }} variant="h3" gutterBottom>
            About Us
          </Typography>
        </div>
        <div style={{ flex: ".45", padding: "1vh 0vw" }}>
          {/* <AccordionTransition /> */}
          <div
            style={{
              flex: ".9",
              padding: "7vh 10vw",
              // PaddingBottom: "70vh",
              display: "flex",
              flexWrap: "wrap",
              gap: "2vh 4vw",

              // width:
            }}
          >
            Global Tuists Financial Services is a pioneering non residence
            banking institution, dedicated to reshaping the banking landscape by
            bringing accessible, high-quality financial services to communities
            worldwide. We understand that financial needs are as diverse as the
            people we serve, and with branches spanning multiple continents, we
            strive to create lasting value for individuals, families, and
            businesses in every corner of the globe. <br />
            <br />
            Our range of services is designed to support our clients at every
            stage of their financial journey. For those looking to plan and
            grow, our savings accounts and long-term deposit options offer
            competitive rates and flexible terms, helping you build a secure
            financial future. If you’re seeking immediate support, our loan
            services provide the resources you need to manage expenses, seize
            new opportunities, or navigate unexpected challenges. With tailored
            lending solutions, we aim to empower individuals and entrepreneurs
            alike, helping to fuel personal and economic growth. <br />
            <br />
            Understanding the importance of seamless global transactions, we
            also offer efficient wire transfer services, allowing you to send
            and receive funds across borders with speed, security, and ease. Our
            digital banking solutions complement our in-person services, making
            it easier than ever to access your accounts, manage your finances,
            and stay connected with our dedicated team from any device, at any
            time. <br />
            Global Tuists Financial Services is committed to more than just
            banking; we’re here to empower our clients and communities by
            providing the tools and support necessary for financial independence
            and stability.
            <br /> <br /> Each branch is staffed with compassionate,
            knowledgeable professionals who understand local needs and are
            dedicated to providing personalized service and guidance. Our
            clients are at the heart of everything we do, and we work tirelessly
            to provide a banking experience that is not only reliable and secure
            but also tailored to your unique goals and aspirations. <br />
            Join the Heritage trust family and experience a banking partnership
            that’s built on trust, innovation, and a shared commitment to your
            success. Let us help you achieve your financial dreams, knowing that
            you have a dedicated team by your side, committed to your growth and
            prosperity, wherever you are in the world.
          </div>
        </div>

        <div style={{ flex: ".2", background: "#142a5a" }}>
          <Footer />
        </div>
      </div>
    </>
  );
};

// ServicesCard Component
const ServicesCard = ({ Header, Content, Icon }) => {
  const IconComponent = Icon;
  return (
    <Card
      sx={{
        width: "23vw",
        height: "25vh",
        display: "flex",
        flexDirection: "column",
        padding: "3vh 3vw",
      }}
    >
      {/* ICON AND HEADER */}
      <div style={{ flex: ".25", display: "flex" }}>
        {IconComponent && (
          <IconComponent style={{ fontSize: "2em", marginRight: ".9vw" }} />
        )}
        <h4 style={{ fontSize: "1.3em", fontWeight: "bold" }}> {Header} </h4>
      </div>
      {/* Content  */}
      <div style={{ flex: ".7" }}>{Content} </div>
    </Card>
  );
};

export default AboutUs;
