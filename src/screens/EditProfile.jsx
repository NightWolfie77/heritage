import {
  Avatar,
  Button,
  Card,
  CircularProgress,
  TextField,
} from "@mui/material";
import React, { useRef, useState } from "react";
import axios from "axios";
import BasicSelect from "../Components/Selects/BasicSelect";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import { selectLoginUserDetails } from "../statemanager/slices/LoginUserSlice";
import "react-international-phone/style.css";
import ReactPhoneInput from "react-phone-input-material-ui";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db, storage } from "../Firebase/Firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { v4 } from "uuid";

function EditProfile() {
  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const [ExchangeFromCurrency, setExchangeFromCurrency] = useState("USD");
  const [ExchangeToCurrency, setExchangeToCurrency] = useState("USD");
  const [resultObject, setResultObject] = useState({});
  const [amount, setAmount] = useState("0");
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(
    userLoginDetailsObject?.PhoneNumber.replace(/\+/g, "")
  );
  const [Name, setName] = useState(userLoginDetailsObject?.Name);
  const [imageObject, setImageObject] = useState({});
  const [imageUrl, setImageUrl] = useState(
    userLoginDetailsObject?.ProfileImage
  );

  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const handleClick = () => {
    fileInputRef.current.click();
  };

  const currencyArray = ["USD", "EUR", "GBP", "AUD", "CAD"];

  const updateProfile = async () => {
    setIsFetchingData(true);

    try {
      const uuidImageId = v4();

      const clientRef = doc(db, `users_db`, userLoginDetailsObject?.AccountId);

      const AttachedFileRef = ref(
        storage,
        `ProfileImage/${imageObject?.name + "-" + uuidImageId}`
      );
      // Upload the image

      let url = "";

      if (imageObject) {
        await uploadBytes(AttachedFileRef, imageObject);

        // Get the download URL
        url = await getDownloadURL(AttachedFileRef);
      }

      await updateDoc(clientRef, {
        Name,
        PhoneNumber: `+${phoneNumber}`,
        ProfileImage: imageObject ? url : userLoginDetailsObject?.ProfileImage,
      });

      setIsFetchingData(false);

      // alert("retrieved");
    } catch (error) {
      console.error(error);
      setIsFetchingData(false);
    }
  };

  const handleFileSelect = async (event) => {
    const selectedFiles = event.target.files;

    const oversizedFiles = Array.from(selectedFiles).some(
      (file) => file.size > 1048576
    );

    if (oversizedFiles) {
      await Swal.fire({
        icon: "error",
        title: "File exceeds 1MB size limit",
        text: "Please upload files below 1MB",
        customClass: {
          container: "custom-swal-container",
        },
      });
      return;
    }

    if (selectedFiles.length > 0) {
      // Assuming you want to handle each selected file
      const file = selectedFiles[0]; // Take the first file

      const imageBlob = URL.createObjectURL(file);

      if (file.type.startsWith("image/")) {
        const maxSizeInBytes = 0.5 * 1024 * 1024; // 15 MB

        if (file.size <= maxSizeInBytes) {
          console.log("File accepted:", file);
          setImageObject(file); // Store the file itself

          setImageUrl(imageBlob);
          // alert(imageBlob);
          // console.log(imageUrl);

          // Reset the value of the file input element
          event.target.value = [];
        }
      } else {
        await Swal.fire({
          icon: "error",
          title: "Please select an image file.",
          //   text: "Please upload files below 1MB",
          customClass: {
            container: "custom-swal-container",
          },
        });
      }
    }
  };

  // ADD ROUTING NUMBER
  // ADDRESS
  // ACCOUNT NUMBER

  // as information to the page

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "86vh",
          display: "flex",
          justifyContent: "center",
          paddingTop: "4vh",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,

            alignItems: "center",
          }}
        >
          <div>
            <div>EDIT PROFILE</div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              // gap: 50,
              justifyContent: "center",
              alignItems: "center",
              width: "20%",
            }}
          >
            <div
              //   className="md:flex md:justify-center md:items-center md:P-[0px 20px]  sm:P-[0px 10px] sm:flex sm:justify-start sm:items-center"
              style={{
                display: "flex",
                gap: "2em",
                // padding: "0px 20px",
                // alignItems: "center",
                flex: "0.6",
                width: "25vw",

                // justifyContent: "center",
                // background: "Peru",
              }}
            >
              <Avatar
                src={imageUrl}
                style={{
                  width: "70px",
                  height: "70px",
                }}
                onClick={handleClick}

                // className="md:w-[20%] md:h-[80%] sm:w-[15%"
              />

              <div>
                {/* <b>UserName</b> <br />{" "} */}

                {/* <Button
                  // disabled={isFetchingData}
                  onClick={handleClick}
                  sx={{ width: "14vw" }}
                  variant="contained"
                >
                  Change photo
                </Button> */}

                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileSelect}
                  accept="image/*" // Limit to video files
                  // multiple
                />
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "20%",
            }}
          >
            <div>
              <div>
                Name <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                value={Name}
                defaultValue={userLoginDetailsObject?.Name}
                type="text"
                onChange={(e) => {
                  setName(e.target.value);
                }}
                className="w-[52vw] md:w-[25vw]"
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "20%",
            }}
          >
            <div>
              <div>
                Phone number <span style={{ color: "red" }}>*</span>
              </div>
              <PhoneField
                defaultValue={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e);
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "20%",
            }}
          >
            <div>
              <div>
                Routing Number <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                value={"990434916"}
                // defaultValue={userLoginDetailsObject?.RoutingNumber}
                type="none"
                onChange={(e) => {
                  "990434916";
                }}
                className="w-[52vw] md:w-[25vw]"
              />
            </div>
          </div>

          <div>
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: "4vw",
                // background: "red",
              }}
            >
              {isFetchingData ? (
                <>
                  {" "}
                  <CircularProgress />
                </>
              ) : (
                ""
              )}
            </div>
          </div>

          <Button
            disabled={isFetchingData}
            onClick={() => {
              // alert("clicked");
              updateProfile();
            }}
            className="w-[52vw] md:w-[25vw]"
            variant="contained"
          >
            Save Profile
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default EditProfile;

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
        containerClass="w-[52vw] md:w-[25vw]"
        value={phoneNumber} // Set the value to the state variable
        onChange={handlePhoneChange} // Handle phone number change
        component={TextField}
        inputProps={{ size: "small" }}
        // fullWidth
        defaultCountry={defaultCountry || "gh"}
        dropdownClass="custom-dropdown-class"
      />
    </React.Fragment>
  );
}
