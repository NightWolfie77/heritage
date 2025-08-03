import { Card, Divider } from "@mui/material";
import React from "react";
import visaCard from "../assets/Images/vecteezy_visa-logo-png-visa-icon-transparent-png_20975570.png";
import payPal from "../assets/Images/paypal-3.svg";
import bitcoin from "../assets/Images/bitcoin.svg";
import skrill from "../assets/Images/skrill-logo.svg";
import mastercard from "../assets/Images/mastercard.svg";

import Swal from "sweetalert2";
import MasterCardWithdrawModal from "../Components/Modals/MasterCardWithdrawModal";
import VisaCardWithdrawModal from "../Components/Modals/VisaCardWithdrawModal";

function Widthdraw() {
  const handlePaymentMethodClick = () => {
    Swal.fire({
      icon: "error",
      title: "Error occured when selecting payment method",
      text: "Please try again in a few minutes",
      customClass: {
        container: "custom-swal-container",
      },
    });
  };

  return (
    <div>
      <div>
        <Card
          style={{
            width: "100%",
            height: "86vh",
            padding: "10px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ flex: ".1", fontWeight: "bold" }}>WITHDRAW MONEY</div>
          <Divider />

          <div style={{ flex: ".9", display: "flex", flexDirection: "column" }}>
            <div style={{ flex: ".2", marginTop: "1vh" }}>
              <h2>Select payment method</h2>
            </div>
            {/* //CARDS */}
            <div
              style={{
                flex: ".65",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "2vw",
                flexWrap: "wrap",
              }}
            >
              {/* <PaymentCard
                image={mastercard}
                handlePaymentMethodClick={handlePaymentMethodClick}
                imageStyle={{ width: "100px" }}
              /> */}

              <MasterCardWithdrawModal />
              <VisaCardWithdrawModal />
              {/* <PaymentCard
                image={visaCard}
                handlePaymentMethodClick={handlePaymentMethodClick}
              /> */}

              <PaymentCard
                image={payPal}
                handlePaymentMethodClick={handlePaymentMethodClick}
              />
              <PaymentCard
                image={bitcoin}
                handlePaymentMethodClick={handlePaymentMethodClick}
                imageStyle={{ width: "100px" }}
              />
              <PaymentCard
                image={skrill}
                handlePaymentMethodClick={handlePaymentMethodClick}
                imageStyle={{ width: "160px" }}
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

const PaymentCard = ({ image, handlePaymentMethodClick, imageStyle }) => {
  return (
    <div
      onClick={() => {
        handlePaymentMethodClick();
      }}
    >
      <Card
        style={{
          // width: "15vw",
          height: "20vh",
          // backgroundImage: `url(${payPal})`,
          // backgroundSize: "contain",
          // backgroundRepeat: "no-repeat",
          cursor: "pointer",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        className="w-[35vw] md:w-[15vw]"
      >
        <img src={image} style={{ width: "180px", ...imageStyle }} />
      </Card>
    </div>
  );
};

export default Widthdraw;
