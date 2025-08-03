import { Button, Card, Divider, TextField } from "@mui/material";
import React from "react";
import BasicSelect from "../Components/BasicSelector/BasicSelect";

function PaymentRequest() {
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
      <Card style={{ width: "100%", height: "40vh" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: "10px",
          }}
        >
          <div>Payment Request</div>
          <Button variant="contained">Contained</Button>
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

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th scope="col" style={styles}>
                  Creadted
                </th>
                <th scope="col" style={styles}>
                  currency
                </th>
                <th scope="col" style={styles}>
                  Amount
                </th>
                <th scope="col" style={styles}>
                  Status
                </th>
                <th scope="col" style={styles}>
                  Sender
                </th>
                <th scope="col" style={styles}>
                  Reciever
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

          <div>Showing 0 To 0 Of 0 Entries</div>
        </div>
      </Card>
    </div>
  );
}

export default PaymentRequest;
