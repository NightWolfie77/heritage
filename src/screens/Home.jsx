import "../App.css";
import LoanPaymentTable from "../Components/Tables/LoanPaymentTable";
import RecentTransactionsTable from "../Components/Tables/RecentTransactionsTable";
import { Avatar, Button } from "@mui/material";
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
} from "@mui/icons-material";
import NotificationBadge from "../Components/Notification/Notifications";
import LanguageMenu from "../Components/Menu/Language";
import AccountMenu from "../Components/Menu/Account";
import Header from "../Components/Header";
import { NavLink, Outlet } from "react-router-dom";
import BasicTree from "../Components/BasicTree";
import NavBarAccordion from "../Components/Accordion/NavBarAccordion";
import { useSelector } from "react-redux";
import { selectLoginUserDetails } from "../statemanager/slices/LoginUserSlice";
// import DisabledAccordion from "../Components/BasicSimpleTreeView";
// import BasicSimpleTreeView from "../Components/BasicSimpleTreeView";
import abstractLogo from "../assets/Images/abstractImage2.jpg";

function Home() {
  const paymentArray = [
    { Name: "Pament", path: "/PaymentRequest" },
    { Name: "Pament3", path: "/path" },
  ];

  const loansArray = [
    // { Name: "Apply new loans", path: "ApplyNewLoan" },
    { Name: "My Loans", path: "MyLoans" },
    // { Name: "Loan Calculator", path: "LoanCalculator" },
  ];
  const depositmoneyArray = [
    // { Name: "Automatic deposit", path: "/AutomaticDeposit" },
    { Name: "Manual deposit", path: "/ManualDeposit" },
    { Name: "Redeem Gift Card", path: "/RedeemGiftCard" },
  ];
  const fixedDepositArray = [
    // { Name: "Apply New FRD", path: "/fixedDepositis/apply" },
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

  return (
    <div
      style={{
        background: "red",
        width: "100%",
        maxHeight: "100vh",
        overflowY: "hidden",
        display: "flex",
        flexDirection: "column",

        // color:
      }}
    >
      <Header />

      <div
        style={{
          flex: ".92",
          background: "#F6F7FB",
          display: "flex",
          gap: "2.5vw",
          padding: "3vh 2vw 11vh 2vw",
          maxHeight: "100vh",
        }}
      >
        <div
          className=" hidden md:flex md:basis-[20%]"
          style={{
            // flex: ".2",
            background: "white",
            borderRadius: ".4vw",
            flexDirection: "column",
            gap: "3vh",
            maxHeight: "95vh",
          }}
        >
          {/* // Avatar area */}
          <div
            style={{
              flex: ".2",
              // background: "red",
              borderTopLeftRadius: ".4vw",
              borderTopRightRadius: ".4vw",
              backgroundImage: `url(${abstractLogo})`,

              // backgroundImage: `url("data:image/jpeg;base64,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")`,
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
              <Avatar
                src={userLoginDetailsObject?.ProfileImage}
                sx={{ width: 60, height: 60 }}
              />
              <div style={{ fontWeight: "bolder" }}>
                {userLoginDetailsObject?.Name}
              </div>
            </div>
          </div>
          {/* // Navigations area */}

          <div
            style={{
              flex: ".8",
              padding: "1vh 2vw",
              overflowY: "scroll",
              // background: "red",
            }}
          >
            <h6
              style={{
                marginBottom: "1vh",
                fontWeight: "bolder",
                fontSize: ".9em",
              }}
            >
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
            <br />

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
            <br />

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
            <br />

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
            <br />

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

        <div
          className=" sm:basis-[100%] md:basis-[80%]"
          style={{
            // flex: ".8",
            minHeight: "90vh",
            overflowY: "scroll",
            // background: "green",
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Home;
