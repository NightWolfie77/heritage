import {
  Button,
  Card,
  CircularProgress,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import BasicSelect from "../../Components/Selects/BasicSelect";
import {
  AttachmentOutlined,
  Close,
  CloudUploadOutlined,
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import { selectLoginUserDetails } from "../../statemanager/slices/LoginUserSlice";
import moment from "moment/moment";
import Swal from "sweetalert2";
import { v4 } from "uuid";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "../../Firebase/Firebase";
import {
  collection,
  doc,
  getDocs,
  increment,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

//SHOULD MAKE THIS A COMPONENT  FOR DATETIME SELECTOR (**ON A TIGHT SCHEDULE)
import { styled } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Stack from "@mui/material/Stack";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import axios from "axios";
import emailjs from "@emailjs/browser";

const ProSpan = styled("span")({
  display: "inline-block",
  height: "1em",
  width: "1em",
  verticalAlign: "middle",
  marginLeft: "0.3em",
  marginBottom: "0.08em",
  backgroundSize: "contain",
  backgroundRepeat: "no-repeat",
  backgroundImage: "url(https://mui.com/static/x/pro.svg)",
});

function Label({ componentName, valueType, isProOnly }) {
  const content = (
    <span>
      <strong>{componentName}</strong> for {valueType} editing
    </span>
  );

  if (isProOnly) {
    return (
      <Stack direction="row" spacing={0.5} component="span">
        <Tooltip title="Included on Pro package">
          <a
            href="https://mui.com/x/introduction/licensing/#pro-plan"
            aria-label="Included on Pro package"
          >
            <ProSpan />
          </a>
        </Tooltip>
        {content}
      </Stack>
    );
  }

  return content;
}

function AdminMakeDeposit() {
  const currencyArray = ["USD", "EUR", "GBP"];
  const depositProductsArray = [
    "Student Deposit",
    "Business Deposit",
    "Enterprise Deposit",
  ];

  const fileInputRef = useRef(null);
  const userLoginDetailsObject = useSelector(selectLoginUserDetails);
  const [fileName, setFileName] = useState([]);
  const [file, setFile] = useState([]);
  const [ExchangeFromCurrency, setExchangeFromCurrency] = useState("USD");
  const [amount, setAmount] = useState(0);
  const [remarks, setRemarks] = useState("");
  const [description, setDescription] = useState("");
  const [isTransactionStated, setIsTransactionStarted] = useState(false);

  const [depositProductSelected, setDepositProductSelected] =
    useState("Student Deposit");

  const [ReceivedUserObject, setReceivedUserObject] = useState({});
  const [SelectedUser, setSelectedUser] = useState("");

  const [selectedDate, setSelectedDate] = useState(dayjs());

  function generateDocumentIdFromUUID(uuid) {
    // Extract only the digits (0-9)
    const digits = uuid.replace(/\D/g, ""); // \D matches anything that's not a digit

    // Take the first 10 digits
    const docId = digits.slice(0, 10);

    // Add the prefix '1011' to the front
    const customDocId = "1011" + docId;

    return customDocId;
  }

  const handleDateChange = (newValue) => {
    setSelectedDate(newValue);
    const formattedDate = newValue.format("YYYY-MM-DD HH:mm");
    console.log(formattedDate); // Output: 2024-08-09 08:30
    // alert(formattedDate);
  };

  const {
    status,
    data: AllUsersArray,
    error,
    refetch: fetchUsers,
    isFetching: isUsersFetching,
  } = useQuery({
    queryKey: ["fetchUsers"],
    queryFn: async () => {
      try {
        const connectionsRef = collection(db, `users_db`);

        const snapshot = await getDocs(connectionsRef);

        // Map through the snapshot docs to extract specific fields
        const queryConnectionsSnap = snapshot.docs.map((doc) => {
          return doc.data();
        });

        return queryConnectionsSnap;
      } catch (error) {
        console.log(error);
      }
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  // useEffect(() => {

  //   const sortedData =

  //   setReceivedAllUsersArray(AllUsersArray)
  // }, [AllUsersArray])

  // bGJTeXdEYXNma2Frb2lWdVVvQ0g

  // SEND SMS

  const sendSMS = async (AmountSent, AccountId, TransactionId, number) => {
    const data = {
      sender: "SPRNFLD",
      message: `REF:${TransactionId}.Confirmed For ${AccountId} Statement: ${AmountSent}`,
      recipients: [number],
    };

    const config = {
      method: "post",
      url: "https://sms.arkesel.com/api/v2/sms/send",
      headers: {
        "api-key": "Q3dRU2xQY1RsS1VlZm5jZWJXd0M",
      },
      data: data,
    };

    try {
      const response = await axios(config);
      console.log(JSON.stringify(response.data));
    } catch (error) {
      alert("error sending message");
      console.log(error);
    }
  };

  // const sendSMS = async () => {
  //   const options = {
  //     method: "POST",
  //     url: "https://d7sms.p.rapidapi.com/messages/v1/send",
  //     headers: {
  //       "x-rapidapi-key": "ab05e36d7cmsh2e30315d4df830fp15fa40jsn35c4f9206e1a",
  //       "x-rapidapi-host": "d7sms.p.rapidapi.com",
  //       "Content-Type": "application/json",
  //     },
  //     data: {
  //       messages: [
  //         {
  //           channel: "sms",
  //           originator: "D7-RapidAPI",
  //           recipients: ["+233503439290"],
  //           content: "Greetings from D7 API ",
  //           data_coding: "text",
  //         },
  //       ],
  //     },
  //   };

  //   try {
  //     const response = await axios.request(options);
  //     alert("sent");
  //     console.log(response.data, "response");
  //   } catch (error) {
  //     alert("error");
  //     console.error(error);
  //   }
  // };

  // const sendSMS = async () => {
  //   const data = new FormData();
  //   data.append("to", "+233503439290");
  //   data.append(
  //     "text",
  //     "Dear customer. We want to say thanks for your trust. Use code MINUS10 for 10 % discount on your next order!"
  //   );

  //   const options = {
  //     method: "POST",
  //     url: "https://sms77io.p.rapidapi.com/sms",
  //     headers: {
  //       "x-rapidapi-key": "ab05e36d7cmsh2e30315d4df830fp15fa40jsn35c4f9206e1a",
  //       "x-rapidapi-host": "sms77io.p.rapidapi.com",
  //     },
  //     data: data,
  //   };

  //   try {
  //     const response = await axios.request(options);
  //     alert("senmt");
  //     console.log(response.data);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  const sendEmail = async (emailContent) => {
    emailjs
      .send("service_w3o8dz9", "template_ubw15rb", emailContent, {
        publicKey: "bL5M1Ag3Tp4MwPzEr",
      })
      .then((error) => {
        alert("message failed");
        console.error(error.text);
      });
  };

  const onSubmit = async () => {
    try {
      if (SelectedUser === "") {
        await Swal.fire({
          icon: "error",
          title: "No user selected",
          text: "Please select desired user",
          customClass: {
            container: "custom-swal-container",
          },
        });

        return;
      }

      if (ExchangeFromCurrency === "" || amount === "" || selectedDate === "") {
        await Swal.fire({
          icon: "error",
          title: "Requied fields * left out",
          text: "Please select and fill all fields",
          customClass: {
            container: "custom-swal-container",
          },
        });
      } else {
        if (amount <= 100) {
          await Swal.fire({
            icon: "warning",
            title: "Deposit amount error",
            text: `Please request deposit amount greater than ${ExchangeFromCurrency} 100`,
            customClass: {
              container: "custom-swal-container",
            },
          });

          return;
        }

        setIsTransactionStarted(true);

        const uuid = v4();
        const dateSent = moment().format("YYYY-MM-DD HH:mm:ss");
        const chargeToPay = amount * 0.18;

        const uuidImageId = v4();

        const selectedFile = file[0];

        // alert(selectedFile?.name);

        const AttachedFileRef = ref(
          storage,
          `DepositFiles/${selectedFile?.name + "-" + uuidImageId}`
        );
        // Upload the image
        await uploadBytes(AttachedFileRef, selectedFile);

        // Get the download URL
        const url = await getDownloadURL(AttachedFileRef);

        const docId = generateDocumentIdFromUUID(uuid);

        const selfRef = doc(db, `users_db/${SelectedUser}/Transactions`, docId);

        await setDoc(selfRef, {
          userAccountId: ReceivedUserObject?.AccountId,
          userBankAccount: ReceivedUserObject?.BankId,
          TransactionId: docId,
          CurrencyDepositedIn: ExchangeFromCurrency,
          DepositAmount: parseInt(amount),
          Type: "Deposit",
          DebitOrCreditStatus: "Credit",
          DateCreated: dateSent,
          TransactionStatus: "Completed",
          TransactionNote: remarks,
        });

        const userProfileRef = doc(db, `users_db`, SelectedUser);

        await updateDoc(userProfileRef, {
          [`${ExchangeFromCurrency}Balance`]: increment(parseInt(amount, 10)),
        });

        // TRSANSACTION TO ACCOUNT HOLDER
        const AdminRef = doc(db, `users_db/Admin/Transactions`, docId);

        await setDoc(AdminRef, {
          userAccountId: ReceivedUserObject?.AccountId,
          userBankAccount: ReceivedUserObject?.BankId,
          TransactionId: docId,
          CurrencyDepositedIn: ExchangeFromCurrency,
          DepositAmount: parseInt(amount),
          Type: "Deposit",
          DebitOrCreditStatus: "Credit",
          DateCreated: dateSent,
          TransactionStatus: "Completed",
          TransactionNote: remarks,
        });
        const formattedPhoneNumber =
          ReceivedUserObject?.PhoneNumber?.toString().replace(/\+/g, "");
        // alert(
        //   formattedPhoneNumber + ReceivedUserObject?.AccountId + amount + uuid
        // );

        // await sendSMS(
        //   amount.toString(),
        //   ReceivedUserObject?.AccountId,
        //   uuid.toString(),
        //   formattedPhoneNumber
        // );

        const EmailContent = {
          OTP_CODE: `${amount} deposited to account ${ReceivedUserObject?.BankId}`,
          // account_number: AccountNumberAndEmail,
          // bank_name: BankName,
          recepient_email: ReceivedUserObject?.Email,
        };
        // await sendEmail(EmailContent);

        setAmount(0);
        setRemarks("");
        setDescription("");
        setSelectedDate("");
        setFile([]);
        setFileName([]);

        await Swal.fire({
          icon: "success",
          title: "Deposited successfully  ",
          text: `${ExchangeFromCurrency} ${amount} has been successfully deposited into ${ReceivedUserObject?.Name}'s your ${ExchangeFromCurrency} successfully`,
          customClass: {
            container: "custom-swal-container",
          },
        });

        setIsTransactionStarted(false);
      }
    } catch (error) {
      console.error(error);
      await Swal.fire({
        icon: "error",
        title: "Error occured depositing money",
        text: "Please try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
      setIsTransactionStarted(false);
    }
  };

  useEffect(() => {
    setReceivedUserObject(
      AllUsersArray?.find((data) => data.AccountId === SelectedUser)
    );
  }, [SelectedUser]);

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "86vh",
          display: "flex",
          justifyContent: "center",
        }}
      >
        {isUsersFetching ? (
          <CircularProgress />
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              height: "100vh",
            }}
          >
            <div
              style={{
                flex: ".1",
                justifyContent: "center",
                alignItems: "center",
                padding: 10,
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: 17, paddingTop: 20 }}>
                Make Deposit
              </div>
            </div>
            <div
              style={{
                flex: ".9",
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                gap: 20,
                // paddingBottom: 20,
              }}
            >
              <div
                style={{
                  flex: ".5",
                  display: "flex",
                  flexDirection: "column",
                  // alignItems: "center",
                  // justifyContent: "center",
                }}
              >
                {" "}
                <div
                  style={
                    {
                      // display: "flex",
                      // flexDirection: "column",
                      // // gap: 40,
                      // justifyContent: "center",
                      // alignItems: "center",
                    }
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 20,
                      justifyContent: "center",
                      // alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexDirection: "column",
                      }}
                    >
                      <div>
                        Select User <span style={{ color: "red" }}>*</span>{" "}
                      </div>

                      <Box sx={{ width: "30vw" }}>
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">
                            {""}
                          </InputLabel>
                          <Select
                            size={"small"}
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            // value={age}
                            defaultValue={""}
                            // label="Age"
                            onChange={(e) => {
                              setSelectedUser(e.target.value);
                            }}
                          >
                            {AllUsersArray &&
                              AllUsersArray?.map((data, index) => {
                                return (
                                  <MenuItem
                                    sx={{ color: "black" }}
                                    key={index}
                                    value={data?.AccountId}
                                  >
                                    {data?.Name} {"  "}( {data?.Email})
                                  </MenuItem>
                                );
                              })}
                          </Select>
                        </FormControl>
                      </Box>

                      <div>
                        Date {""}
                        <span style={{ color: "red" }}>*</span>
                      </div>
                      {/* <TextField
                        id="outlined"
                        // label="Outlined" Remarks
                        variant="outlined"
                        disabled
                        value={moment().add(1, "months").format("YYYY-MM-DD")}
                        sx={{ width: "30vw" }}
                      /> */}

                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                          value={selectedDate}
                          onChange={handleDateChange}
                          slotProps={{
                            textField: { InputProps: { size: "small" } },
                          }}
                          // sx={{ height: "20vh" }}
                        />
                      </LocalizationProvider>

                      <div>Remarks</div>
                      <TextField
                        id="textField"
                        multiline
                        minRows={3}
                        maxRows={5}
                        //   label="Outlined"
                        value={remarks}
                        // size="small"
                        variant="outlined"
                        label={
                          <span
                            style={{
                              color: remarks.length == 60 ? "red" : "black",
                            }}
                          >
                            {remarks.length}/60
                          </span>
                        }
                        InputProps={{ inputProps: { maxLength: 60 } }}
                        sx={{ width: "30vw" }}
                        onChange={(e) => {
                          setRemarks(e.target.value);
                        }}
                      />
                    </div>

                    {isTransactionStated === true ? <CircularProgress /> : ""}

                    <Button
                      onClick={onSubmit}
                      disabled={isTransactionStated}
                      sx={{ width: "20vw" }}
                      variant="contained"
                    >
                      Deposit
                    </Button>
                  </div>
                </div>
              </div>
              <div
                style={{
                  flex: ".5",
                  display: "flex",
                  justifyContent: "center",
                  // gap: 40,
                }}
              >
                <div
                // style={{
                //   display: "flex",
                //   flexDirection: "column",
                //   // gap: 40,
                //   justifyContent: "center",
                //   alignItems: "center",
                // }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      flexDirection: "column",
                    }}
                  >
                    <div>
                      Currency <span style={{ color: "red" }}>*</span>{" "}
                    </div>

                    <BasicSelect
                      label=""
                      defaultSelect={ExchangeFromCurrency}
                      itemsArray={currencyArray}
                      selectSize={"small"}
                      inputStyle={{ width: "30vw" }}
                      onChange={(e) => {
                        setExchangeFromCurrency(e);
                      }}
                    />

                    <div>
                      Amount <span style={{ color: "red" }}>*</span>
                    </div>
                    <TextField
                      id="outlined"
                      // label="Outlined"
                      variant="outlined"
                      value={amount}
                      type="number"
                      onChange={(e) => {
                        let amount = e.target.value;
                        setAmount(amount.toString());
                      }}
                      sx={{ width: "30vw" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

export default AdminMakeDeposit;
