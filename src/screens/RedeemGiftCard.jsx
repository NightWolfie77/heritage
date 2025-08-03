import { Button, Card, Divider, TextField } from "@mui/material";
import React from "react";

function RedeemGiftCard() {
  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "86vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "start",
          paddingTop: "2vh",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div>
            <div>REDEEM GIFT CARD</div>
          </div>
          <div>
            <div>GIFT CARD CODE *</div>
            <TextField
              id="outlined"
              //   label="Outlined"
              variant="outlined"
              sx={{ width: "20vw" }}
            />
          </div>

          <Button sx={{ width: "20vw" }} variant="contained">
            Redeem Gift Card
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default RedeemGiftCard;
