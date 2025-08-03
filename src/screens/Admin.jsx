import React from "react";
import Header from "../Components/Header";
import { Avatar, Button, TextField } from "@mui/material";
import { Add, KeyboardArrowDown, Person } from "@mui/icons-material";

const Admin = () => {
  return (
    <div
      style={{
        // background: "white",
        width: "100%",
        background: "#F6F7FB",

        height: "100vh",
        // overflowY: "hidden",
        display: "flex",
        flexDirection: "column",

        // color:
      }}
    >
      <Header />

      <div
        style={{
          flex: ".92",
          //   background: "white",
          display: "flex",
          //   gap: "3vh",
          gap: "2.5vw",
          padding: "2vh 2vw 3vh 2vw",
          //   maxHeight: "100vh",

          // color:
        }}
      >
        <div
          style={{
            flex: ".2",
            background: "white",
            borderRadius: ".4vw",
            display: "flex",
            flexDirection: "column",
            gap: "3vh",
          }}
        >
          {/* // Avatar area */}
          <div
            style={{
              flex: ".2",
              // background: "white",
              borderTopLeftRadius: ".4vw",
              borderTopRightRadius: ".4vw",

              backgroundImage: `url("data:image/jpeg;base64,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")`,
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
              <Avatar />
              <div style={{ fontWeight: "bolder" }}>Admin</div>
            </div>
          </div>
          {/* // Navigations area */}
          <div style={{ flex: ".8", padding: "1vh 2vw" }}>
            <Button
              id="demo-customized-button"
              aria-haspopup="true"
              variant="contained"
              disableElevation
              startIcon={<Person />}
              endIcon={<KeyboardArrowDown />}
              // sx={{ color: "#6A7378" }}
              sx={{
                textTransform: "none",
                marginTop: "1vh",
                marginBottom: "2vh",
              }}
              color="primary"
            >
              Select Account
            </Button>

            <Button
              id="demo-customized-button"
              aria-haspopup="true"
              variant="contained"
              disableElevation
              endIcon={<Add />}
              // sx={{ color: "#6A7378" }}
              sx={{ textTransform: "none" }}
              color="primary"
            >
              Create new account
            </Button>
          </div>
        </div>

        {/* /// EDIT CONTENT AREA */}
        <div style={{ flex: ".8", display: "flex", flexDirection: "column" }}>
          <div
            style={{
              background: "white",
              flex: ".2",
              display: "flex",
              gap: "3vw",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={"USD balance ($)"}
              variant="outlined"
              type="number"
              // defaultValue={userData.surname}
            />{" "}
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={<div>EUR balance (&#8364;) </div>}
              variant="outlined"
              type="number"
              // defaultValue={userData.surname}
            />{" "}
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={<div>GBP balance (&#163;) </div>}
              variant="outlined"
              type="number"
              // defaultValue={userData.surname}
            />{" "}
          </div>
          <div
            style={{
              background: "white",
              flex: ".2",
              display: "flex",
              gap: "3vw",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={"Active loans"}
              variant="outlined"
              // defaultValue={userData.surname}
            />{" "}
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={"Payment request"}
              variant="outlined"
              type="number"
              // defaultValue={userData.surname}
            />{" "}
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={"Active fixed deposits"}
              variant="outlined"
            />{" "}
            <TextField
              // className="md:w-[15vw] sm:w-[80vw]"
              id="outlined-basic"
              label={"Active fixed deposits"}
              variant="outlined"
            />{" "}
          </div>

          <div
            style={{
              background: "white",
              flex: ".25",
              //   display: "flex",
              //   flexDirection: "column",
              //   gap: "2vh",
            }}
          >
            <RecentTransactionTable />
            {/* <RecentTransactionTable /> */}

            <Button
              id="demo-customized-button"
              aria-haspopup="true"
              variant="contained"
              disableElevation
              endIcon={<Add />}
              // sx={{ color: "#6A7378" }}
              sx={{ textTransform: "none" }}
              color="primary"
            >
              Add transaction
            </Button>
          </div>
          <div style={{ background: "white", flex: ".25" }}>
            <LoanTable />
            <Button
              id="demo-customized-button"
              aria-haspopup="true"
              variant="contained"
              disableElevation
              endIcon={<Add />}
              // sx={{ color: "#6A7378" }}
              sx={{ textTransform: "none" }}
              color="primary"
            >
              Add loan payment
            </Button>
          </div>
          <div style={{ background: "white", flex: ".1" }}>
            <Button
              id="demo-customized-button"
              aria-haspopup="true"
              variant="contained"
              disableElevation
              endIcon={<Add />}
              // sx={{ color: "#6A7378" }}
              sx={{ textTransform: "none" }}
              color="primary"
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const RecentTransactionTable = () => {
  return (
    <span style={{ display: "flex", width: "100%", marginBottom: "1vh" }}>
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Date"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Currency"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Change"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Grand Total"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"DR/CR"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Type"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Method"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Date"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Status"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Details"}
        variant="outlined"
      />{" "}
    </span>
  );
};

const LoanTable = () => {
  return (
    <span style={{ display: "flex", width: "100%", marginBottom: "2vh" }}>
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Loan ID"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Next Payment Date"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Status"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Amount to Pay"}
        variant="outlined"
      />
      <TextField
        // className="md:w-[15vw] sm:w-[80vw]"
        id="outlined-basic"
        label={"Action"}
        variant="outlined"
      />
    </span>
  );
};

export default Admin;
