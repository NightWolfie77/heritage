import { Button, Card, Divider, TextField } from "@mui/material";
import React from "react";
import BasicSelect from "../Components/BasicSelector/BasicSelect";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

function ClosedTicket() {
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
          <div style={{ fontWeight: "bold", fontSize: 18 }}>Closed Tickets</div>
          <div style={{ gap: 10, display: "flex" }}>
            <Button
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "row",
                justifyItems: "center",
              }}
              variant="contained"
            >
              <AddCircleOutlineIcon /> Add New
            </Button>
          </div>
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
            {/* <div>Show</div>
            <BasicSelect /> */}
            {/* <div style={{ marginLeft: "-35%" }}> Entries</div> */}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ClosedTicket;
