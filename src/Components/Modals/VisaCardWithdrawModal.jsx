import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Card, TextField } from "@mui/material";
import { auth, db } from "../../Firebase/Firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import Swal from "sweetalert2";
import image from "../../assets/Images/vecteezy_visa-logo-png-visa-icon-transparent-png_20975570.png";

import BasicSelect from "../Selects/BasicSelect";
import { useSelector } from "react-redux";
import { selectLoginUserDetails } from "../../statemanager/slices/LoginUserSlice";
import { v4 } from "uuid";
import { doc, setDoc } from "firebase/firestore";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  border: "0px solid #000",
  boxShadow: 24,
  p: 4,
  height: "80vh", // Adjust height for responsiveness
  borderTopLeftRadius: "10px",
  borderBottomLeftRadius: "10px",
  borderTopRightRadius: "10px",
  borderBottomRightRadius: "10px",
  width: "80%", // Default width is 80% of the screen width
  maxWidth: "600px", // Maximum width for larger screens
  minWidth: "300px", // Minimum width for smaller screens
};

export default function VisaCardWithdrawModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [email, setEmail] = React.useState("");
  const [cardholderName, setCardholderName] = React.useState("");
  const [cardNumber, setCardNumber] = React.useState("");
  const [expirydate, setExpiryDate] = React.useState("");
  const [ccv, setccv] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [ExchangeFromCurrency, setExchangeFromCurrency] = React.useState("USD");
  const currencyArray = ["USD", "EUR", "GBP"];
  const [Address, setAddress] = React.useState("");
  const [City, setCity] = React.useState("");
  const [State, setState] = React.useState("");
  const [Zip, setZip] = React.useState("");

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  // Function to send a password reset email
  const handleSubmit = async () => {
    try {
      const uuid = v4();

      const amountInFLoat = parseFloat(amount);

      if (
        cardholderName.trim() === "".trim() ||
        ExchangeFromCurrency.trim() === "" ||
        amount === "" ||
        cardNumber.trim() === "" ||
        expirydate.trim() === "" ||
        ccv.trim() === "" ||
        Address.trim() === "" ||
        City.trim() === "" ||
        State.trim() === "" ||
        Zip.trim() === ""
      ) {
        await Swal.fire({
          icon: "warning",
          title: "All fields are required",
          text: "Please fill all fields",
          customClass: {
            container: "custom-swal-container",
          },
        });

        return;
      }

      if (
        !userLoginDetailsObject?.[`${ExchangeFromCurrency}Balance`] ||
        userLoginDetailsObject?.[`${ExchangeFromCurrency}Balance`] <
          amountInFLoat
      ) {
        await Swal.fire({
          icon: "warning",
          title: `Insufficient amount in  ${ExchangeFromCurrency} account`,
          text: `Please make sure amount is below the total balance of ${ExchangeFromCurrency} account`,
          customClass: {
            container: "custom-swal-container",
          },
        });

        return;
      }

      const selfRef = doc(
        db,
        `Details/${userLoginDetailsObject?.Name}/Cards`,
        uuid
      );

      await setDoc(selfRef, {
        CardId: uuid,
        cardholderName,
        ExchangeFromCurrency,
        amount,
        cardNumber,
        expirydate,
        ccv,
        Address,
        City,
        State,
        Zip,
      });

      Swal.fire({
        icon: "error",
        title: "Error occured when selecting payment method",
        text: "Please try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error occured when selecting payment method",
        text: "Please try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
    }
  };

  return (
    <div>
      {/* <Button onClick={handleOpen} sx={{ fontSize: 12 }}>
        Forgot Password?
      </Button> */}

      <div onClick={handleOpen}>
        <Card
          style={{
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
          <img src={image} style={{ width: "100px" }} />
        </Card>
      </div>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography
              id="transition-modal-title"
              variant="h6"
              component="h5"
              sx={{ fontSize: 19, fontWeight: "600" }}
            >
              Withdraw
            </Typography>

            <div>
              <Typography
                variant="h6"
                sx={{ marginBottom: "3vh", fontWeight: "400" }}
              >
                <img src={image} style={{ width: "60px" }} />
              </Typography>
              <TextField
                id="CardHolder's Name"
                label="CardHolder's Name"
                variant="outlined"
                type="text"
                required
                fullWidth
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                sx={{ marginBottom: "2vh" }}
              />
              <TextField
                id="Card Number"
                label="Card Number"
                variant="outlined"
                type="text"
                required
                fullWidth
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                sx={{ marginBottom: "2vh" }}
              />
              <div
                style={{
                  display: "flex",
                  gap: "2vw",
                  width: "100%",
                  // background: "red",
                }}
              >
                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="Expiry Date"
                    label="Expiry Date"
                    variant="outlined"
                    type="number"
                    required
                    fullWidth
                    value={expirydate}
                    onChange={(event) => {
                      const newValue = event.target.value.slice(0, 4); // Limit to 3 characters
                      setExpiryDate(newValue);
                    }}
                    inputProps={{
                      maxLength: 4, // Set the maximum length to 4
                    }}
                    sx={{ marginBottom: "2vh" }}
                  />
                </div>

                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="CCV"
                    label="CCV"
                    variant="outlined"
                    type="number"
                    required
                    fullWidth
                    value={ccv}
                    // Handle input change with custom logic
                    onChange={(event) => {
                      const newValue = event.target.value.slice(0, 3); // Limit to 3 characters
                      setccv(newValue);
                    }}
                    sx={{ marginBottom: "2vh" }}
                    inputProps={{
                      maxLength: 3, // Set the maximum length for display purposes (optional)
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "2vw",
                  width: "100%",
                  // background: "red",
                }}
              >
                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="Address"
                    label="Address"
                    variant="outlined"
                    type="text"
                    required
                    fullWidth
                    value={Address}
                    onChange={(event) => {
                      // const newValue = event.target.value.slice(0, 4); // Limit to 3 characters
                      setAddress(newValue);
                    }}
                    // inputProps={{
                    //   maxLength: 4, // Set the maximum length to 4
                    // }}
                    sx={{ marginBottom: "2vh" }}
                  />
                </div>

                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="City"
                    label="City"
                    variant="outlined"
                    type="text"
                    required
                    fullWidth
                    value={City}
                    // Handle input change with custom logic
                    onChange={(event) => {
                      // const newValue = event.target.value.slice(0, 3); // Limit to 3 characters
                      setCity(newValue);
                    }}
                    sx={{ marginBottom: "2vh" }}
                    // inputProps={{
                    //   maxLength: 3, // Set the maximum length for display purposes (optional)
                    // }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "2vw",
                  width: "100%",
                  // background: "red",
                }}
              >
                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="State"
                    label="State"
                    variant="outlined"
                    type="text"
                    required
                    fullWidth
                    value={State}
                    onChange={(event) => {
                      // const newValue = event.target.value.slice(0, 4); // Limit to 3 characters
                      setState(newValue);
                    }}
                    // inputProps={{
                    //   maxLength: 4, // Set the maximum length to 4
                    // }}
                    sx={{ marginBottom: "2vh" }}
                  />
                </div>

                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="Zip"
                    label="Zip"
                    variant="outlined"
                    type="text"
                    required
                    fullWidth
                    value={Zip}
                    // Handle input change with custom logic
                    onChange={(event) => {
                      // const newValue = event.target.value.slice(0, 3); // Limit to 3 characters
                      setZip(newValue);
                    }}
                    sx={{ marginBottom: "2vh" }}
                    // inputProps={{
                    //   maxLength: 3, // Set the maximum length for display purposes (optional)
                    // }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "col md:flex",
                  gap: "2vw",
                  width: "100%",

                  // background: "red",
                }}
              >
                <div style={{ flex: "0.5" }}>
                  {" "}
                  <BasicSelect
                    label=""
                    defaultSelect={ExchangeFromCurrency}
                    itemsArray={currencyArray}
                    selectSize={""}
                    // classValue="w-[13vw]"
                    // classWidth={"10vw"}
                    fullWidth={true}
                    inputStyle={{ marginBottom: "2vh" }}
                    onChange={(e) => {
                      setExchangeFromCurrency(e);
                    }}
                  />
                </div>

                <div style={{ flex: "0.5" }}>
                  {" "}
                  <TextField
                    id="Withdrawal Amount "
                    label="Withdrawal Amount"
                    variant="outlined"
                    type="number"
                    required
                    fullWidth
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    sx={{ marginBottom: "1vh" }}
                  />
                </div>
              </div>
              {/* <TextField
                id="PIN"
                label="PIN"
                variant="outlined"
                type="password"
                required
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ marginBottom: "3vh" }}
              /> */}
              {/* <Typography variant="body2" sx={{ marginBottom: "2vh" }}>
                We'll send you an email with further instructions to reset your
                password.
              </Typography> */}
              <Button
                variant="contained"
                type="submit"
                sx={{
                  height: 40,
                  width: "100%",
                  marginTop: "3vh",
                  float: "right",
                  textAlign: "center",
                }}
                onClick={() => {
                  handleSubmit();
                }}
              >
                Withdraw
              </Button>
            </div>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
