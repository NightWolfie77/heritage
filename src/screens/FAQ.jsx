import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Fade from "@mui/material/Fade";
import backgroundImage from "../assets/Images/workersBg.jpg";
import Footer from "../Components/Footer/Footer";

const FAQ = () => {
  return (
    <div style={{ height: "170vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: ".1" }} className="mb-[10vh] md:mb-[0vh]"></div>
      <div
        style={{
          flex: ".25",
          minHeight: "40vh",
          background: `linear-gradient(rgba(34, 58, 102, 0.8), rgba(34, 58, 102, 0.8)), url(${backgroundImage})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "50% 50%",
          backgroundSize: "cover",
          display: "grid",
          placeContent: "center",
        }}
      >
        <Typography
          style={{ color: "white" }}
          className=""
          variant="h3"
          gutterBottom
        >
          Frequently Asked Questions
        </Typography>
      </div>
      <div style={{ flex: ".45", padding: "1vh 20vw" }}>
        <AccordionTransition />
      </div>

      <div style={{ flex: ".2", background: "#142a5a" }}>
        <Footer />
      </div>
    </div>
  );
};

export default FAQ;

function AccordionTransition() {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpansion = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div>
      {faqData.map((faq, index) => (
        <Accordion
          key={index}
          expanded={expanded === faq.panel}
          onChange={handleExpansion(faq.panel)}
          slots={{ transition: Fade }}
          slotProps={{ transition: { timeout: 400 } }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${faq.panel}-content`}
            id={`${faq.panel}-header`}
          >
            <Typography variant="h6">{faq.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="h5" color="textSecondary">
              {faq.genericSolution}
            </Typography>
            <Typography>{faq.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

const faqData = [
  {
    panel: "panel1",
    question: "How to open an account?",
    genericSolution: "Account opening is straightforward and secure.",
    answer:
      "Simply click Sign Up, enter details, and verify your email to start.",
  },
  {
    panel: "panel2",
    question: "How to deposit money?",
    genericSolution: "We offer various safe deposit options.",
    answer: "Use online gateways like PayPal, Stripe, or visit our office.",
  },
  {
    panel: "panel3",
    question: "How to withdraw money from my account?",
    genericSolution: "Flexible withdrawal methods are available.",
    answer: "Withdraw to your bank account or mobile banking account.",
  },
  // {
  //   panel: "panel4",
  //   question: "How to apply for a loan?",
  //   genericSolution: "We provide loan options based on collateral.",
  //   answer: "Apply easily if you meet the collateral requirements.",
  // },
  {
    panel: "panel4",
    question: "How to apply for a fixed deposit?",
    genericSolution: "Fixed deposits are simple and secure.",
    answer: "Ensure you have sufficient balance, then apply in your account.",
  },
];
