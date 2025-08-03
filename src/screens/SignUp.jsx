import React, { useState } from "react";
import signupcss from "../styles/Signup.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import mailLogo from "../../src/assets/Images/typing.jpg";
import { v4 as uuidv4, v4 } from "uuid";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControl,
  FormControlLabel,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  Modal,
  OutlinedInput,
  Pagination,
  TextField,
  Typography,
  withStyles,
} from "@mui/material";
import {
  AddAPhoto,
  Close,
  Facebook,
  Instagram,
  LocationCityOutlined,
  Search,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
// import { v4 as uuidv4, v4 } from "uuid";
import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
// import { auth, db, storage } from "../../../../Firebase/Firebase";
import moment from "moment/moment";
// import PhoneInputComponent from "../TextField.jsx/PhoneComponent";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { auth, db, storage } from "../Firebase/Firebase";
import Swal from "sweetalert2";
import { createUserWithEmailAndPassword } from "firebase/auth";
import ReactPhoneInput from "react-phone-input-material-ui";
import {
  setLoginStatus,
  setLoginUserDetails,
} from "../statemanager/slices/LoginUserSlice";
import BasicSelect from "../Components/Selects/BasicSelect";
import logo from "../assets/Images/heritage-trust-bank-high-resolution-logo-white-transparent.png";
import logoBlack from "../assets/Images/heritage-trust-bank-high-resolution-logo-black-transparent.png";
import emailjs from "@emailjs/browser";

// react-international-phone

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const uuid = uuidv4();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [submitBtnEnabler, setSubmitBtnEnabler] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [typeOfBusiness, setTypeOfBusiness] = useState("");
  const [agreement, setAgreement] = useState(false);

  function generateNumberString() {
    const prefix = "990014";
    const randomNumber = Math.floor(Math.random() * 100000000)
      .toString()
      .padStart(8, "0");
    return prefix + randomNumber;
  }

  function generateRoutingNumber() {
    // Offshore banks usually start with '99' as per some unofficial conventions
    let fedRoutingSymbol = "99" + Math.floor(Math.random() * 9) + "0"; // Example: 9900-9990

    // Use a fixed ABA institution identifier for consistency
    let institutionID = "3491"; // Example fixed institution identifier

    let partialRouting = fedRoutingSymbol + institutionID;

    // Calculate the check digit using the modulus 10 algorithm
    function calculateCheckDigit(routingNumber) {
      let weights = [3, 7, 1];
      let sum = 0;

      for (let i = 0; i < routingNumber.length; i++) {
        sum += parseInt(routingNumber[i]) * weights[i % 3];
      }

      let checkDigit = (10 - (sum % 10)) % 10; // Ensure it's a valid modulus 10
      return checkDigit;
    }

    let checkDigit = calculateCheckDigit(partialRouting);

    return partialRouting + checkDigit;
  }

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "45%",
    height: "45%",
    bgcolor: "background.paper",
    border: "transparent",
    boxShadow: 24,
    borderRadius: "1vw",
    padding: "0vw 4vw",
    display: "flex",
    zIndex: 0,
    flexDirection: "column",
    paddingTop: "3vh",
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const [verification, setVerification] = useState("");

  const sendEmail = async (
    emailContent,
    emailTemplateId,
    welcomeEmailAddress
  ) => {
    emailjs
      .send("service_dll4ogz", emailTemplateId, emailContent, {
        publicKey: "LRNolvvwplhdNwnkJ",
      })
      .then(
        () => {
          // alert("message sent successfully");
          Swal.fire({
            icon: "success",
            title: "Email sent successfully",
            text: `Welcome message sent to ${welcomeEmailAddress}`,
            customClass: {
              container: "custom-swal-container",
            },
          });
        },
        (error) => {
          Swal.fire({
            icon: "error",
            title: "Error sending email",
            text: `Please send message manually from zoho mail with (support@heritagetrustfinancialservices.com)`,
            customClass: {
              container: "custom-swal-container",
            },
          });
          console.error(error.text);
        }
      );
  };
  // function to create a new user
  const onSubmit = async (formData, e) => {
    e.preventDefault();
    // alert("here");
    const { Name, Email, Password } = formData;

    if (verification !== "tuistbank@@2024.") {
      await Swal.fire({
        icon: "warning",
        title: "Invalid authorisation",
        text: "Enter verification code again",
        customClass: {
          container: "custom-swal-container",
        },
      });
      // setSubmitBtnEnabler(false);
      return;
    }

    try {
      const uuid = uuidv4();

      let numberString;
      let isUnique = false;

      while (!isUnique) {
        numberString = generateNumberString();

        const q = query(
          collection(db, "users_db"),
          where("BankId", "==", numberString)
        );
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          isUnique = true;
        }
      }

      await createUserWithEmailAndPassword(auth, Email, Password)
        .then(async (userCredential) => {
          const user = userCredential.user;
          setSubmitBtnEnabler(true);

          const clientRef = doc(db, `users_db`, user.uid);

          // upload the image to google storage
          // POSSIBLE BUG FIX .. reject any image file name which has %2F or %20 in its name

          let profileUrl = "";

          // let routingNumb = generateRoutingNumber();
          await setDoc(clientRef, {
            AccountId: user.uid,
            BankId: numberString,
            Name,
            Email,
            PhoneNumber: `+${phoneNumber}`,
            DateCreated: moment().format("YYYY-MM-DD HH:mm:ss"),
            ProfileImage: profileUrl,
            // RoutingNumber: "990434916",
            // InitialAccountSetupPassword: uuid.substring(0, 11),
          });
          setSubmitBtnEnabler(false);

          dispatch(setLoginStatus(true));
          dispatch(
            setLoginUserDetails({
              AccountId: user.uid,
              BankId: numberString,
              Name,
              Email,
              PhoneNumber: `+${phoneNumber}`,
              ProfileImage: profileUrl,
              // RoutingNumber: "990434916",
            })
          );

          const EmailContent = {
            to_name: Name,
            from_email: Email,
          };
          await sendEmail(EmailContent, "template_mv6kbih", Email);

          handleClose();
          navigate("/dashboard");
          setTypeOfBusiness("");
          reset();
          // Navigate to login
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.log("errorCode", errorCode, "errorMessage", errorMessage);

          if (errorCode === "auth/email-already-in-use") {
            Swal.fire({
              icon: "warning",
              title: "G-Account Exists",
              text: "Please use a different email",
              customClass: {
                container: "custom-swal-container",
              },
            });

            setSubmitBtnEnabler(false);
          }
        });
    } catch (error) {
      console.error(error);
      setSubmitBtnEnabler(false);

      await Swal.fire({
        icon: "warning",
        title: "An Error Occured",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
    }
  };

  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <div
      id={signupcss.container}
      className="lg:w-[100%]  lg:h-[100vh] lg:flex lg:flex-row 
    sm:w-[100%]  sm:h-[100vh] sm:flex sm:flex-col
    
    md:w-[100%]  md:h-[100vh] md:flex md:flex-row 
    tb:w-[100%]  tb:h-[100vh] tb:flex tb:flex-row 
    "
    >
      <div
        id={signupcss.leftdisplay}
        className=" hidden lg:basis-[63%] tb:basis-[63%] tb:block lg:block  md:basis-[63%] md:block gradient-bg"
        style={{ position: "relative" }}
      >
        <div className="text-container">
          <h1
            style={{
              marginTop: "24vh",
              fontSize: "4.5em",
              lineHeight: "1",
              color: "white",
              fontWeight: "500",

              position: "absolute",
              top: 0,
              left: "5vw",
            }}
          >
            Welcome to
          </h1>

          {/* <h1
            style={{
              marginTop: "24vh",
              fontSize: "3.8em",
              lineHeight: "1",
              color: "white",
              fontWeight: "500",

              position: "absolute",
              top: "12vh",
              left: "5vw",
            }}
          >
            Banking App
          </h1> */}

          <img
            src={logo}
            style={{
              width: "500px",
              marginRight: "2vw",
              marginTop: "24vh",

              position: "absolute",
              top: "12vh",
              left: "5vw",
            }}
          />

          <h1
            style={{
              marginTop: "24vh",
              fontSize: "1.8em",
              lineHeight: "1",
              color: "white",
              fontWeight: "500",
              marginBottom: "10vh",

              position: "absolute",
              bottom: "17vh",
              left: "5vw",
            }}
          >
            Enter your valid information and create your account
          </h1>
          <h1
            style={{
              marginTop: "24vh",
              fontSize: "1.3em",
              lineHeight: "1",
              color: "white",
              fontWeight: "500",
              marginBottom: "10vh",

              position: "absolute",
              bottom: "10vh",
              left: "5vw",
            }}
          >
            Smart way to keep your money safe and secure
          </h1>

          {/* 
        <p
          style={{
            width: "37vw",
            fontSize: "1.6em",
            color: "white",
            fontWeight: "370",
            position: "relative",
            zIndex: 10,
          }}
        >
          Smart way to keep your money safe and secure
        </p> */}
        </div>
        <div className="gradients-container">
          <div className="g1"></div>
          <div className="g2"></div>
          <div className="g3"></div>
          <div className="g4"></div>
          <div className="g5"></div>
          <div className="interactive"></div>
        </div>
      </div>
      <div
        id={signupcss.rightdisplay}
        className="lg:basis-[37%] tb:basis-[37%] sm:basis-[100%] md:basis-[37%]"
        style={{ overflowY: "scroll" }}
      >
        <img src={logoBlack} style={{ marginBottom: "2vh", width: "270px" }} />
        <h2> Create Account </h2>
        <div>
          {" "}
          Or{" "}
          <span style={{ color: "blue", cursor: "pointer" }}>
            {" "}
            <Link to="/login"> log in to your account</Link>
          </span>{" "}
        </div>{" "}
        <form
          style={{ display: "flex", flexDirection: "column", gap: "4vh" }}
          onSubmit={handleSubmit(onSubmit)}
        >
          <TextField
            id="Name"
            label="Name"
            variant="outlined"
            required
            type="text"
            // value={inputID}
            fullWidth
            // sx={{ width: 360 }}
            onChange={(e) => {
              // setInputID(e.target.value);
            }}
            {...register("Name", { required: true })}
          />
          <TextField
            id="Email"
            label="Email"
            variant="outlined"
            required
            type="email"
            fullWidth
            // value={inputID}
            // sx={{ width: 360 }}
            onChange={(e) => {
              // setInputID(e.target.value);
            }}
            {...register("Email", { required: true })}
          />

          <div>
            <PhoneField
              defaultValue=""
              onChange={(e) => {
                setPhoneNumber(e);
              }}
            />
          </div>

          <FormControl fullWidth variant="outlined">
            <InputLabel htmlFor="outlined-adornment-password">
              Password
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password"
              type={showPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Password"
              {...register("Password", { required: true })}
            />
          </FormControl>

          <FormControl fullWidth variant="outlined">
            <InputLabel htmlFor="outlined-adornment-password">
              Confirm Password
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password"
              type={showPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Confirm Password"
              {...register("ConfirmPassword", { required: true })}
            />
          </FormControl>

          <FormControlLabel
            // required
            control={
              <Checkbox
                onChange={(e) => {
                  setAgreement(e.target.checked);
                }}
              />
            }
            label={
              <div style={{ fontSize: ".8em" }}>
                {" "}
                I agree with the{" "}
                <span style={{ color: "#5585FE" }}>Privacy Policy</span>
                {" & "}
                <span style={{ color: "#5585FE" }}>
                  terms and conditions
                </span>{" "}
              </div>
            }
          />
          {/* tuistbank@@2024. */}
          {/* tuistbank@info.com */}
          <Button
            type="button"
            variant="contained"
            disable={submitBtnEnabler}
            onClick={async () => {
              if (!agreement) {
                await Swal.fire({
                  icon: "warning",
                  title: "Read privacy and terms & conditions",
                  text: "Please tick terms and condition box to proceed",
                  customClass: {
                    container: "custom-swal-container",
                  },
                });
                return;
              }

              if (!open) {
                handleOpen();
              }
            }}
            sx={{
              height: 40,
              width: 360,
              display: "flex",
            }}
          >
            Create my account
          </Button>
          {submitBtnEnabler === true ? (
            <CircularProgress sx={{ marginLeft: "5vw", marginTop: "1vh" }} />
          ) : (
            ""
          )}

          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="child-modal-title"
            aria-describedby="child-modal-description"
          >
            <Box
              className="cardBackground primaryTextColor"
              sx={{
                ...style,
                paddingBottom: "2vh",
                display: "flex",
                flexDirection: "column",
                gap: "4vh",
              }}
            >
              <h2>Enter Authorisation Code</h2>
              <TextField
                required
                id="outlined-basic"
                label="Admin Auth Code"
                variant="outlined"
                fullWidth={true}
                value={verification}
                sx={{ width: "30vw" }}
                onChange={(e) => {
                  setVerification(e.target.value);
                }}
              />
              <Button
                type="submit"
                variant="contained"
                disabled={submitBtnEnabler}
                sx={{ height: 40, width: "30vw" }}
                onClick={handleSubmit(onSubmit)}
                // color="secondary"
              >
                Verify and continue
              </Button>
            </Box>
          </Modal>
        </form>
      </div>
    </div>
  );
};

export default Signup;

function PhoneField({ defaultCountry, onChange, classes, defaultValue }) {
  // Initialize state to hold the phone number value
  const [phoneNumber, setPhoneNumber] = useState(defaultValue);

  // Handle phone number change
  const handlePhoneChange = (value) => {
    setPhoneNumber(value);
    // Call the onChange function passed from the parent component, if provided
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <React.Fragment>
      {/* Render ReactPhoneInput with default value and onChange handler */}
      <ReactPhoneInput
        value={phoneNumber} // Set the value to the state variable
        onChange={handlePhoneChange} // Handle phone number change
        component={TextField}
        fullWidth
        defaultCountry={defaultCountry || "gh"}
        dropdownClass="custom-dropdown-class"
        style={{ width: "100%" }}
      />
    </React.Fragment>
  );
}
