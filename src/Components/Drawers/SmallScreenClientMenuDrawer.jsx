import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import { Close, Menu, PersonAddAlt1 } from "@mui/icons-material";
import logoImage from "../../assets/Images/heritage-trust-bank-high-resolution-logo-black-transparent.png";
import abstractLogo from "../../assets/Images/abstractImage2.jpg";

import NavBarAccordion from "../../Components/Accordion/NavBarAccordion";
import { Avatar, Button, IconButton } from "@mui/material";
import {
  Add,
  AirplaneTicket,
  AirplaneTicketOutlined,
  SavingsOutlined,
  AccountBalanceOutlined,
  AccountBalanceWalletOutlined,
  ContactSupportOutlined,
  QuestionAnswer,
  LiveHelpOutlined,
  MonetizationOnOutlined,
  SwapHoriz,
  AttachMoney,
  Apple,
  AssessmentOutlined,
  CreditCard,
  CurrencyExchange,
  Dashboard,
  Money,
  MoneyOff,
  Remove,
  Send,
  SendOutlined,
  DashboardOutlined,
  PeopleOutlineOutlined,
  MonitorOutlined,
  ArrowRightAltOutlined,
} from "@mui/icons-material";
import { NavLink, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectLoginUserDetails } from "../../statemanager/slices/LoginUserSlice";

export default function SmallScreenClientMenuDrawer() {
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

  const paymentArray = [
    { Name: "Pament", path: "/PaymentRequest" },
    { Name: "Pament3", path: "/path" },
  ];

  const loansArray = [
    // { Name: "Apply new loans", path: "ApplyNewLoan" },
    { Name: "My Loans", path: "MyLoans" },
    { Name: "Loan Calculator", path: "LoanCalculator" },
  ];
  const depositmoneyArray = [
    // { Name: "Automatic deposit", path: "/AutomaticDeposit" },
    { Name: "Manual deposit", path: "/ManualDeposit" },
    { Name: "Redeem Gift Card", path: "/RedeemGiftCard" },
  ];
  const fixedDepositArray = [
    { Name: "Apply New FRD", path: "/fixedDepositis/apply" },
    { Name: "All FDR", path: "/allFDR" },
    // { Name: "FDR Packages", path: "/fdrPackages" },
  ];
  const dspSchemeArray = [
    { Name: "All DPS", path: "/allDSP" },
    { Name: "Due DPS", path: "/dueDSP" },
    { Name: "DPS Packages", path: "/dspPackages" },
  ];
  const supportTicketArray = [
    { Name: "Active Tickets", path: "/activeTickets" },
    { Name: "Pending Tickets", path: "/pendingTickets" },
    { Name: "Closed Tickets", path: "/closedTicket" },
  ];
  //

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const list = (anchor) => (
    <Box
      className="cardBackground primaryTextColor"
      sx={{
        width: 300,
        height: "100%",
        padding: "3vh 1vw",
        display: "flex",
        flexDirection: "column",
        zIndex: "1300",
        // background: "red",
      }}
      role="presentation"
      //   onClick={toggleDrawer(anchor, false)}
      //   onKeyDown={toggleDrawer(anchor, false)}
    >
      {/* // Header  */}

      <div
        style={{
          flex: ".07",
          display: "flex",
          paddingLeft: "2vw",
          alignItems: "center",
          paddingBottom: "4vh",
        }}
      >
        <Close
          style={{ marginRight: "1vw" }}
          onClick={toggleDrawer(anchor, false)}
        />
        <img
          // className="sm:hidden md:block"
          style={{ width: "200px" }}
          src={logoImage}
        />
      </div>
      <div
        style={{
          flex: ".13",
          // background: "red",
          borderTopLeftRadius: ".4vw",
          borderTopRightRadius: ".4vw",
          backgroundImage: `url(${abstractLogo})`,
          backgroundSize: "cover",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "1vh",
          }}
        >
          <Avatar src={userLoginDetailsObject?.ProfileImage} />
          <div style={{ fontWeight: "bolder" }}>
            {userLoginDetailsObject?.Name}
          </div>
        </div>
      </div>

      {/* //Search and Filter Sections */}
      <div style={{ flex: ".8", display: "flex", flexDirection: "column" }}>
        {/* // NavBAR FIRST HALF */}

        <div
          style={{
            padding: "1vh 2vw",
            overflowY: "scroll",
            display: "flex",
            flexDirection: "column",
            // background: "red",
          }}
        >
          <h6 style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
            NAVIGATIONS
          </h6>

          <NavLink to="/dashboard">
            {({ isActive }) => (
              <Button
                startIcon={
                  <DashboardOutlined
                    style={{
                      width: "1.3vw",
                      color: "black",
                    }}
                  />
                }
                sx={{
                  textTransform: "none",
                  fontSize: ".8em",
                  color: "rgba(7, 1, 1, 0.635)",
                  background: isActive ? "#e6ebf0" : "",
                }}
                className={isActive ? "active" : ""}
              >
                Dashboard
              </Button>
            )}
          </NavLink>

          <NavLink to="/sendMoney">
            {({ isActive }) => (
              <Button
                startIcon={
                  <SendOutlined style={{ width: "1.3vw", color: "black" }} />
                }
                sx={{
                  textTransform: "none",
                  fontSize: ".8em",
                  color: "rgba(7, 1, 1, 0.635)",
                  background: isActive ? "#e6ebf0" : "",
                }}
                className={isActive ? "active" : ""}
              >
                Send Money
              </Button>
            )}
          </NavLink>

          <NavLink to="/ExchangeMoney">
            {({ isActive }) => (
              <Button
                startIcon={
                  <CurrencyExchange
                    style={{ width: "1.3vw", color: "black" }}
                  />
                }
                sx={{
                  textTransform: "none",
                  fontSize: ".8em",
                  color: "rgba(7, 1, 1, 0.635)",
                  background: isActive ? "#e6ebf0" : "",
                }}
                className={isActive ? "active" : ""}
              >
                Exchange Money{" "}
              </Button>
            )}
          </NavLink>
          <NavLink to="/WireTransfer">
            {({ isActive }) => (
              <Button
                startIcon={
                  <SwapHoriz style={{ width: "1.3vw", color: "black" }} />
                }
                sx={{
                  textTransform: "none",
                  fontSize: ".8em",
                  color: "rgba(7, 1, 1, 0.635)",
                  background: isActive ? "#e6ebf0" : "",
                }}
                className={isActive ? "active" : ""}
              >
                Wire Transfer{" "}
              </Button>
            )}
          </NavLink>

          <NavBarAccordion
            detailsArray={depositmoneyArray}
            Icon={SavingsOutlined}
            label=" Deposit Money"
          />

          <NavLink to="/Widthdraw">
            {({ isActive }) => (
              <Button
                startIcon={
                  <MonetizationOnOutlined
                    style={{ width: "1.3vw", color: "black" }}
                  />
                }
                sx={{
                  textTransform: "none",
                  fontSize: ".8em",
                  color: "rgba(7, 1, 1, 0.635)",
                  background: isActive ? "#e6ebf0" : "",
                }}
                className={isActive ? "active" : ""}
              >
                Withdraw{" "}
              </Button>
            )}
          </NavLink>
          <br />

          <NavBarAccordion
            label="Loans"
            detailsArray={loansArray}
            Icon={AccountBalanceWalletOutlined}
          />

          <NavBarAccordion
            detailsArray={fixedDepositArray}
            label="Fixed Deposit"
            Icon={AccountBalanceOutlined}
          />
          {/* <NavBarAccordion
              detailsArray={dspSchemeArray}
              label="DPS Scheme"
              Icon={Apple}
            /> */}

          {/* <NavBarAccordion
              detailsArray={supportTicketArray}
              label="Support Tickets"
              Icon={LiveHelpOutlined}
            /> */}

          <NavLink to="/transactionsReport">
            {({ isActive }) => (
              <Button
                startIcon={
                  <AssessmentOutlined
                    style={{ width: "1.3vw", color: "black" }}
                  />
                }
                sx={{
                  textTransform: "none",
                  fontSize: ".8em",
                  color: "rgba(7, 1, 1, 0.635)",
                  background: isActive ? "#e6ebf0" : "",
                }}
                className={isActive ? "active" : ""}
              >
                Transactions Report{" "}
              </Button>
            )}
          </NavLink>
        </div>
      </div>
    </Box>
  );

  return (
    <div>
      {["left"].map((anchor) => (
        <React.Fragment key={anchor}>
          {/* <Button>{anchor} sat </Button> */}

          {/* <PlayerProfileAdd clickFunction={toggleDrawer(anchor, true)} /> */}
          <IconButton onClick={toggleDrawer(anchor, true)}>
            <Menu sx={{ color: "white" }} />
          </IconButton>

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
