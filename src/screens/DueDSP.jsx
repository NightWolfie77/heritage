import { Button, Card, Divider, TextField } from "@mui/material";
import React from "react";
import BasicSelect from "../Components/BasicSelector/BasicSelect";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

function DueDSP() {
  const tableStyle = {
    borderCollapse: "collapse",
    letterSpacing: "1px",
    fontSize: "0.8rem",
    width: "100%",
    color: "black",
    backgroundColor: "#F5F5F5",
  };
  const styles = {
    padding: "15px 10px",
  };
  return (
    <div>
      <Card>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: "10px",
          }}
        >
          <div style={{ fontWeight: "bold", fontSize: 18 }}>Due DPS</div>
          {/* <div style={{ gap: 10, display: "flex" }}>
            <Button style={{ width: "8vw" }} variant="contained">
              All
            </Button>
            <Button
              style={{
                width: "70%",
                display: "flex",
                flexDirection: "row",
                justifyItems: "center",
              }}
              variant="contained"
            >
              <AddCircleOutlineIcon /> Add New
            </Button>
          </div> */}
        </div>
        <Divider />
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: "10px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
            }}
          >
            <div>Show</div>
            <BasicSelect />
            <div style={{ marginLeft: "-35%" }}> Entries</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
            }}
          >
            <div>search</div>
            <TextField id="searchbasic" variant="outlined" />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            paddingTop: 15,
            padding: 15,
          }}
        >
          <table style={tableStyle}>
            <thead>
              <tr>
                <th scope="col" style={styles}>
                  DPS Plan
                </th>
                <th scope="col" style={styles}>
                  User Account
                </th>
                <th scope="col" style={styles}>
                  Installment
                </th>
                <th scope="col" style={styles}>
                  Total Paid
                </th>
                <th scope="col" style={styles}>
                  After Matured
                </th>
                <th scope="col" style={styles}>
                  Status
                </th>
                <th scope="col" style={styles}>
                  Next Installment
                </th>
                <th scope="col" style={styles}>
                  Action
                </th>
              </tr>
              <tbody>
                <tr>
                  <th>content here</th>
                </tr>
              </tbody>
            </thead>
          </table>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 20,
            }}
          >
            <div>Showing 0 To 0 Of 0 Entries</div>
            <div style={{ display: "flex", flexDirection: "row", gap: 10 }}>
              <div
                style={{
                  border: "1px solid grey",
                  width: "3vw",
                  height: "5vh",
                  borderRadius: 15,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div>1</div>
              </div>
              <div
                style={{
                  border: "1px solid grey",
                  width: "3vw",
                  height: "5vh",
                  borderRadius: 15,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div>1</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default DueDSP;
