import React, { useEffect, useRef, useState } from "react";
import logincss from "../styles/Login.module.css";
import {
  Button,
  CircularProgress,
  ListItem,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Check,
  CheckCircleOutline,
  HighlightOffOutlined,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";

import mailLogo from "../../src/assets/Images/Vector Image.jpeg";
import { useDispatch, useSelector } from "react-redux";
import { auth, db } from "../Firebase/Firebase";
import Swal from "sweetalert2";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useForm } from "react-hook-form";
import {
  selectLoginUserDetails,
  setLoginStatus,
  setLoginUserDetails,
} from "../statemanager/slices/LoginUserSlice";
import ForgotPasswordModal from "../Components/Modals/ForgotPasswordModal";
import logo from "../assets/Images/heritage-trust-bank-high-resolution-logo-white-transparent.png";
import logoBlack from "../assets/Images/heritage-trust-bank-high-resolution-logo-black-transparent.png";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  or,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { MuiOtpInput } from "mui-one-time-password-input";
import emailjs from "@emailjs/browser";
import numeral from "numeral";
import { v4 } from "uuid";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const [isSendingMoney, setIsSendingMoney] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(null);
  const [isOtpSent, setIsOtpSent] = useState(null);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [IsLoading, setIsLoading] = useState(false);
  const SweetAlertWarning = (title, message) => {
    Swal.fire({
      icon: "warning",
      title: title,
      text: message,
      customClass: {
        container: "custom-swal-container",
      },
    });
  };

  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const [time, setTime] = useState(300); // 5 minutes in seconds
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(interval);
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, time]);

  const startTimer = async () => {
    setTime(300); // reset time to 3 minutes
    setIsActive(true);
  };

  /// send otp
  function generateRandom6DigitNumber() {
    const min = 100000; // Minimum 6-digit number
    const max = 999999; // Maximum 6-digit number

    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const sendEmailOTPServerNoReply = async (emailContent, emailTemplateId) => {
    emailjs
      .send("service_bnhwj1f", emailTemplateId, emailContent, {
        publicKey: "0CE2DOAH4--Bfnc42",
      })
      .then(
        () => {
          // alert("message sent successfully");
        },
        (error) => {
          alert("message failed");
          console.error(error.text);
        }
      );
  };
  const sendEmailOTP = async (useremail) => {
    try {
      const uuid = v4();

      const optCode = generateRandom6DigitNumber();
      const OtpRef = doc(
        db,
        `users_db/${userLoginDetailsObject?.AccountId}/OTPCODES`,
        uuid
      );
      await setDoc(OtpRef, {
        Otp: optCode,
        createdAt: serverTimestamp(),
      });
      // recepient_email: userLoginDetailsObject?.Email,

      const EmailContent = {
        OTP_CODE: `${optCode}`,
        recepient_email: useremail,
      };
      await sendEmailOTPServerNoReply(EmailContent, "template_78jjoyb");

      setIsOtpSent(true);
      startTimer();
      Swal.fire({
        icon: "success",
        title: "OTP sent to your email successfully!",
        text: "Check your email to complete the process",
        customClass: {
          container: "custom-swal-container",
        },
      });
    } catch (error) {
      console.error(error);
      setIsOtpSent(false);
      Swal.fire({
        icon: "warning",
        title: "Failed to send otp due to server issues",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
    }
  };

  const handleLogin = async (formData, e) => {
    e.preventDefault();
    try {
      // const {email,password} = formData

      setIsLoading(true);
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;
      const accountId = user.uid;

      if (user) {
        // dispatch(setLoginStatus(true));
        const userInfoRef = doc(db, `users_db/${accountId}`);
        const userInfoSnap = await getDoc(userInfoRef);

        if (!isOtpSent && !isOtpVerified) {
          // alert("sending ");
          sendEmailOTP(formData.email);

          setIsLoading(false);

          setEmail(formData.email);
          setPassword(formData.password);
          // dispatch(setLoginUserDetails(userInfoSnap.data()));
          return;
        }

        dispatch(setLoginStatus(true));
        dispatch(setLoginUserDetails(userInfoSnap.data()));

        if (userInfoSnap.data()?.AdminStatus) {
          navigate("/admin/dashboard");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (error) {
      setIsLoading(false);
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error("Error code:", errorCode);
      // console.error("Error message:", errorMessage);
      switch (errorCode) {
        case "auth/wrong-password":
          SweetAlertWarning(
            "Wrong Password",
            "The password you entered was wrong"
          );
          break;
        case "auth/missing-password":
          SweetAlertWarning("Missing Password", "Please enter a password");
          break;
        case "auth/network=request-failed":
          SweetAlertWarning(
            "Request Failed",
            "Please check your internet connectivity"
          );
          break;
        case "auth/user-not-found":
          SweetAlertWarning("Account doesn't exist", "Account doesn't exist");
          break;
        case "auth/user-disabled":
          SweetAlertWarning(
            "Account disabled",
            "Account has been disabled. Contact support team for help"
          );
          break;
        case "auth/invalid-email":
          SweetAlertWarning("Invalid email", "Please enter an email");
          break;
        case "auth/invalid-credential":
          SweetAlertWarning(
            "Unkown credentials",
            "This account does not exist or your credentials are wrong"
          );
          break;
        default:
      }
    }
  };

  const verifyEmailOtp = async () => {
    try {
      setIsLoading(true);

      const now = new Date();
      const fiveMinutesAgo = new Date(now.getTime() - 300000); // 5 minutes in milliseconds

      const q = query(
        collection(
          db,
          `users_db/${userLoginDetailsObject?.AccountId}/OTPCODES`
        ),
        where("createdAt", ">=", Timestamp.fromDate(fiveMinutesAgo)),
        where("createdAt", "<=", Timestamp.fromDate(now)),
        orderBy("createdAt", "desc") // Sort by createdAt in descending order
      );

      const querySnapshot = await getDocs(q);
      const documents = querySnapshot.docs.map((doc) => doc.data());

      // console.log(documents, "DocsVery");

      if (documents.length > 0 && documents[0]?.Otp == otp) {
        // Assuming the OTP is returned in the response

        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;
        const accountId = user.uid;

        if (user) {
          // dispatch(setLoginStatus(true));
          const userInfoRef = doc(db, `users_db/${accountId}`);
          const userInfoSnap = await getDoc(userInfoRef);

          dispatch(setLoginStatus(true));
          dispatch(setLoginUserDetails(userInfoSnap.data()));

          setIsLoading(false);
          if (userInfoSnap.data()?.AdminStatus) {
            navigate("/admin/dashboard");
          } else {
            navigate("/dashboard");
          }
        }
      } else {
        Swal.fire({
          icon: "error",
          title: "Invalid OTP ",
          text: "Please check your mail and type in the most current otp code received",
          customClass: {
            container: "custom-swal-container",
          },
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "warning",
        title: "Failed to verify otp due to server issues",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div
      id={logincss.container}
      className="lg:w-[100%]  lg:h-[100vh] lg:flex lg:flex-row 
        sm:w-[100%]  sm:h-[100vh] sm:flex sm:flex-col
        md:w-[100%]  md:h-[100vh] md:flex md:flex-row 
        tb:w-[100%]  tb:h-[100vh] tb:flex tb:flex-row"
    >
      <div
        id={logincss.leftdisplay}
        className="hidden lg:basis-[63%] tb:basis-[63%] tb:block lg:block   md:basis-[63%] md:block gradient-bg"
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
          {/* 
          <h1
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
            Enter your registered email and password and login into your account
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
        id={logincss.rightdisplay}
        className="lg:basis-[37%] tb:basis-[37%] sm:basis-[100%] md:basis-[37%]"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* <img
          className="md:hidden"
          width="200px"
          style={{ position: "absolute", top: "2vh" }}
          src={mailLogo}
        /> */}

        <form
          className="sm:p-[5%] lg:p-[0%] tb:p-[0%]"
          onSubmit={handleSubmit(handleLogin)}
        >
          {/* <h1
            style={{
              fontSize: "2em",
              fontWeight: "bolder",
              marginBottom: "2vh",
            }}
          >
            {" "}
            Bank APP and logo{" "}
          </h1> */}
          <img
            src={logoBlack}
            style={{ marginBottom: "2vh", width: "270px" }}
          />
          <h2> LogIn </h2>
          <div>
            {" "}
            Or{" "}
            <span style={{ color: "blue", cursor: "pointer" }}>
              {" "}
              <Link to="/signup"> Create account</Link>
            </span>{" "}
          </div>{" "}
          <ul>
            <li>
              <TextField
                id="Email"
                label="Email"
                variant="outlined"
                required
                type="email"
                sx={{ width: 337 }}
                {...register("email", { required: true })}
              />
            </li>
            <li>
              <TextField
                id="Password"
                label="Password"
                variant="outlined"
                required
                // value={password}
                // onChange={(e) => {
                //   setPassword(e.target.value);
                // }}
                type={showPassword ? "text" : "password"} // Toggle between "text" and "password"
                sx={{ width: 337, height: 100 }}
                {...register("password", { required: true })}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleTogglePasswordVisibility}
                        edge="end"
                        aria-label="toggle password visibility"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </li>
            {isOtpSent ? (
              <li>
                {" "}
                <span style={{ width: "100%", textAlign: "center" }}>
                  OTP sent to email: {email}{" "}
                  <span
                    style={{
                      fontSize: ".7em",
                      fontWeight: "bolder",
                      color: "red",
                    }}
                  >
                    {" "}
                    {/* ( Dial *928*12# you didn't see the message ) {"  "}{" "} */}
                    {formatTime(time)}
                  </span>
                </span>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "2vw",
                    width: "100%",
                  }}
                >
                  {" "}
                  <MuiOtpInput
                    className="w-[60vw] md:w-[19vw]"
                    length={6}
                    value={otp}
                    onChange={(newValue) => {
                      setOtp(newValue);
                      setIsOtpVerified(null);
                      // alert(newValue);
                    }}
                  />
                  <Button
                    disabled={isSendingMoney}
                    onClick={async () => {
                      // await setIsSendingMoney(true);
                      verifyEmailOtp();
                    }}
                    className="w-[10vw] md:w-[3vw]"
                    variant="contained"
                  >
                    Verify
                  </Button>
                  {/* {isSendingMoney.toString()} */}
                  {isSendingMoney == true ? <CircularProgress /> : ""}
                  {isOtpVerified ? (
                    <IconButton>
                      <CheckCircleOutline sx={{ color: "green" }} />
                    </IconButton>
                  ) : isOtpVerified === false ? (
                    <IconButton>
                      <HighlightOffOutlined sx={{ color: "red" }} />
                    </IconButton>
                  ) : (
                    ""
                  )}
                </div>{" "}
              </li>
            ) : (
              ""
            )}
          </ul>
          {isOtpSent ? (
            ""
          ) : (
            <Button
              variant="contained"
              sx={{ height: 37, width: 337 }}
              disabled={IsLoading}
              type="submit"
            >
              Login
            </Button>
          )}
          <div
            style={{
              display: "flex",
              gap: "1vw",
              justifyContent: "center",
              marginTop: "2vh",
            }}
          >
            {/* <span style={{ color: "#5585FE" }}>Privacy Policy</span> */}
            {/* {" & "} */}
            {/* <span style={{ color: "#5585FE" }}>terms and conditions</span>{" "} */}
          </div>
          {IsLoading && (
            <CircularProgress sx={{ marginLeft: "5vw", marginTop: "1vh" }} />
          )}
          <br />
          <div style={{ marginTop: "3vh", textAlign: "center" }}>
            <ForgotPasswordModal />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
