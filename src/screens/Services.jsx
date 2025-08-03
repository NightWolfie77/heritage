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

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Services</title>
        <meta
          name="description"
          content="Discover our range of financial services including loans, wire transfers, ......."
        />

        <link rel="canonical" href="/services" />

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
            Our Services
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
            }}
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
        // width: "23vw",
        // height: "25vh",
        // display: "flex",
        // flexDirection: "column",
        padding: "3vh 3vw",
      }}
      className="flex flex-col w-[75vw] h-[22vh] md:w-[23vw] md:h-[25vh] "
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

export default Services;
