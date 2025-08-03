import {
  Button,
  Card,
  CircularProgress,
  IconButton,
  TextField,
} from "@mui/material";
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
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { db } from "../Firebase/Firebase";
import moment from "moment/moment";
import { v4 } from "uuid";
import { selectLoginUserDetails } from "../statemanager/slices/LoginUserSlice";
import { useSelector } from "react-redux";
import BasicSelect from "../Components/Selects/BasicSelect";
import CountrySelect from "../Components/AutoCompletes/CountrySelect";
import axios from "axios";
import OTPInput from "react-otp-input";
import { MuiOtpInput } from "mui-one-time-password-input";
import {
  Check,
  CheckCircleOutline,
  HighlightOffOutlined,
} from "@mui/icons-material";
import emailjs from "@emailjs/browser";
import numeral from "numeral";
import { selectAppResources } from "../statemanager/slices/DatabaseSlice";

function WireTransfer() {
  // 1. Create a transaction with type send money and all necessary info and status as pending send balance status
  // 2. send same info to admin for approval
  // 3. If approved change statuses of bot admin and user to to completed
  // 4. Deduct the amount from users balance
  // 5. credit the recepients balance

  // otp textbelt API KEY
  //a2efb7b187e64ec80ff600ac089a4f6d6b00e055RoRMO5sC5ZF1EzDRUpGeGJA5p

  // twilio Account Recovery COde
  // AMCSZDT5KDFKAHWHZ938A516

  const [swiftCode, setSwiftCode] = useState("");
  const [isValid, setIsValid] = useState(null);

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const AppResources = useSelector(selectAppResources);

  const [ExchangeFromCurrency, setExchangeFromCurrency] = useState("USD");
  const [amount, setAmount] = useState(0);
  const [AccountNumberAndEmail, setAccountNumberAndEmail] = useState("");
  const [AccountHolderName, setAccountHolderName] = useState("");
  const [BankName, setBankName] = useState("");
  const [CountrySelectedCode, setCountrySelectedCode] = useState("");
  const [nationalityValue, setNationalityValue] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [bankAddress, setBankAddress] = useState("");

  const [isSendingMoney, setIsSendingMoney] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(null);

  const [note, setNote] = useState("");

  const currencyArray = ["USD", "EUR", "GBP", "AUD", "CAD"];

  function generateDocumentIdFromUUID(uuid) {
    // Extract only the digits (0-9)
    const digits = uuid.replace(/\D/g, ""); // \D matches anything that's not a digit

    // Take the first 10 digits
    const docId = digits.slice(0, 10);

    // Add the prefix '1011' to the front
    const customDocId = "1011" + docId;

    return customDocId;
  }

  // 1 Create a transactio with type send money and all necessary info and status as pending  send balance status
  // 2 . sedn same info to admin for approval
  // 3. If approved change statuses of bot admin and user to to completed
  // 4. Deduct the amount from users balance
  // 5. credit the recepients balance

  const validateSwiftCode = (code) => {
    const swiftCodePattern = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/;
    return swiftCodePattern.test(code);
  };

  const handleChange = (event) => {
    const { value } = event.target;
    setSwiftCode(value);
    setIsValid(validateSwiftCode(value));
  };

  const [phoneNumber, setPhoneNumber] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(null);
  const [otp, setOtp] = useState("");

  const [otpInput, setOtpInput] = useState("");

  const sendOtp = async () => {
    const formattedPhoneNumber = userLoginDetailsObject?.PhoneNumber.replace(
      /\+/g,
      ""
    );

    // alert(formattedPhoneNumber);
    // +1 (747) 316-3118

    const data = {
      expiry: 5,
      length: 6,
      medium: "sms",
      message:
        "DO NOT SHARE. Use %otp_code% , valid for 5mins to complete activity. Report to Springgield if you did not make this request",
      number: formattedPhoneNumber,
      sender_id: "SPRNFLD",
      type: "numeric",
    };
    // WlNCUHlucmNDbkxKSHhlcXVkZGY
    const headers = {
      "api-key": "Q3dRU2xQY1RsS1VlZm5jZWJXd0M",
    };

    axios
      .post("https://sms.arkesel.com/api/otp/generate", data, { headers })
      .then((response) => {
        console.log(response.data, "otp");

        if (response.data.code === "1000") {
          // Assuming the OTP is returned in the response
          // alert("otp sent");
          setIsOtpSent(true);
          startTimer();
          Swal.fire({
            icon: "success",
            title: "Otp sent to your number successfully!",
            text: "Check your phone to complete the process",
            customClass: {
              container: "custom-swal-container",
            },
          });
        } else {
          setIsOtpSent(false);
          Swal.fire({
            icon: "warning",
            title: "Failed to send otp due to server issues",
            text: "Try again in a few minutes",
            customClass: {
              container: "custom-swal-container",
            },
          });
          // alert("otp failed");
        }
      })
      .catch((error) => {
        // alert("error sending");
        Swal.fire({
          icon: "warning",
          title: "Failed to send otp due to server issues",
          text: "Try again in a few minutes",
          customClass: {
            container: "custom-swal-container",
          },
        });
        setIsOtpSent(null);

        console.error("There was an error sending the OTP!", error);
        // setIsOtpSent("There was an error sending the OTP!");
      });
  };

  const verifyOtp = async () => {
    const data = {
      api_key: "Q3dRU2xQY1RsS1VlZm5jZWJXd0M",
      code: otp,
      number: userLoginDetailsObject?.PhoneNumber.replace(/\+/g, ""),
    };
    const headers = {
      "api-key": "Q3dRU2xQY1RsS1VlZm5jZWJXd0M",
    };
    axios
      .post("https://sms.arkesel.com/api/otp/verify", data, { headers })
      .then(async (response) => {
        console.log(response.data, "verify");

        if (response.data.code === "1100") {
          // Assuming the OTP is returned in the response

          setIsOtpVerified(true);

          const uuid = v4();

          const docId = generateDocumentIdFromUUID(uuid);
          const dateSent = moment().format("YYYY-MM-DD HH:mm:ss");
          const chargeToPay = amount * 0.18;

          const selfRef = doc(
            db,
            `users_db/${userLoginDetailsObject?.AccountId}/Transactions`,
            docId
          );

          await setDoc(selfRef, {
            SenderAccountId: userLoginDetailsObject?.AccountId,
            SenderBankAccount: userLoginDetailsObject?.BankId,
            TransactionId: docId,
            RecepientBankAccount: AccountHolderName,
            RecepientAccountId: AccountNumberAndEmail,
            SwiftCode: swiftCode,
            BankName: BankName,
            Country: nationalityValue,
            CurrencyTransferedIn: ExchangeFromCurrency,
            AmountTransfered: parseInt(amount),
            ChargeToBePaid: chargeToPay,
            GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
            Type: "Wire Transfer",
            DebitOrCreditStatus: "Debit",
            DateCreated: dateSent,
            TransactionStatus: "Pending",
            TransactionNote: note,
          });

          // TRSANSACTION TO ACCOUNT HOLDER
          const AdminRef = doc(db, `users_db/Admin/Transactions`, docId);

          await setDoc(AdminRef, {
            SenderAccountId: userLoginDetailsObject?.AccountId,
            SenderBankAccount: userLoginDetailsObject?.BankId,
            TransactionId: docId,
            RecepientBankAccount: AccountHolderName,
            RecepientAccountId: AccountNumberAndEmail,
            SwiftCode: swiftCode,
            BankName: BankName,
            Country: nationalityValue,
            CurrencyTransferedIn: ExchangeFromCurrency,
            AmountTransfered: parseInt(amount),
            ChargeToBePaid: chargeToPay,
            GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
            Type: "Wire Transfer",
            DebitOrCreditStatus: "Debit",
            DateCreated: dateSent,
            TransactionStatus: "Pending",
            TransactionNote: note,
          });
          await Swal.fire({
            icon: "success",
            title: "Awaiting security verification",
            text: "Your transaction will be complete in a few minutes",
            customClass: {
              container: "custom-swal-container",
            },
          });

          setIsSendingMoney(false);

          // setExchangeFromCurrency("USD");
          // setAmount("");
          // setAccountNumberAndEmail("");
          // setNote("");
        } else {
          setIsSendingMoney(false);

          setIsOtpVerified(false);
        }
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Error verifying otp please input otp again",
          text: "If the error persists please wait a few minutes and try again",
          customClass: {
            container: "custom-swal-container",
          },
        });
        setIsSendingMoney(false);

        setIsOtpVerified(null);

        console.error("There was an error sending the OTP!", error);
        // setIsOtpSent("There was an error sending the OTP!");
      });
  };

  // const verifyOtp = () => {
  //   if (otpInput === otp) {
  //     alert('OTP verified successfully!');
  //   } else {
  //     alert('OTP verification failed.');
  //   }
  // };

  function generateRandom6DigitNumber() {
    const min = 100000; // Minimum 6-digit number
    const max = 999999; // Maximum 6-digit number

    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  const sendEmail = async (emailContent, emailTemplateId) => {
    emailjs
      .send("service_ekobywl", emailTemplateId, emailContent, {
        publicKey: "xZTflqkqI0UwqnTnm",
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
  const sendEmailOTP = async () => {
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
        account_number: AccountNumberAndEmail,
        bank_name: BankName,
        recepient_email: userLoginDetailsObject?.Email,
      };
      await sendEmailOTPServerNoReply(EmailContent, "template_78jjoyb");

      // insured bridge
      // insured heritage bank
      //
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

  async function getRecentDocuments() {
    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 300000); // 5 minutes in milliseconds

    const q = query(
      collection(db, `users_db/${userLoginDetailsObject?.AccountId}/OTPCODES`),
      where("createdAt", ">=", Timestamp.fromDate(fiveMinutesAgo)),
      where("createdAt", "<=", Timestamp.fromDate(now))
    );

    const querySnapshot = await getDocs(q);
    const documents = querySnapshot.docs.map((doc) => doc.data());
    console.log(documents);
    return documents; // You can return the documents for further processing
  }

  const verifyEmailOtp = async () => {
    try {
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

        setIsOtpVerified(true);

        // Generate document ID

        const uuid = v4();

        const docId = generateDocumentIdFromUUID(uuid);

        const dateSent = moment().format("YYYY-MM-DD HH:mm:ss");

        const selfRef = doc(
          db,
          `users_db/${userLoginDetailsObject?.AccountId}/Transactions`,
          docId
        );

        const userTransactionRef = doc(db, `app_resources`, "admin");
        const docSnap = await getDoc(userTransactionRef);
        console.log(docSnap.data(), "consolelogo");

        const chargeToPay = amount * docSnap.data()?.taxRate;

        if (!docSnap.data()) {
          Swal.fire({
            icon: "warning",
            title: "Failed to verify otp due to server issues",
            text: "Try again in a few minutes",
            customClass: {
              container: "custom-swal-container",
            },
          });

          return;
        }

        await setDoc(selfRef, {
          SenderAccountId: userLoginDetailsObject?.AccountId,
          SenderBankAccount: userLoginDetailsObject?.BankId,
          TransactionId: docId,
          RecepientBankAccount: AccountHolderName,
          RecepientAccountId: AccountNumberAndEmail,
          SwiftCode: swiftCode,
          BankName: BankName,
          Country: nationalityValue,
          CurrencyTransferedIn: ExchangeFromCurrency,
          AmountTransfered: parseInt(amount),
          ChargeToBePaid: "",
          GrandTotal: parseInt(amount),
          // GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
          Type: "Wire Transfer",
          DebitOrCreditStatus: "Debit",
          DateCreated: dateSent,
          TransactionStatus: "Pending",
          TransactionNote: note,
          RoutingNumber: routingNumber,
          BankAddress: bankAddress,
        });

        // TRSANSACTION TO ACCOUNT HOLDER
        const AdminRef = doc(db, `users_db/Admin/Transactions`, docId);

        await setDoc(AdminRef, {
          SenderAccountId: userLoginDetailsObject?.AccountId,
          SenderBankAccount: userLoginDetailsObject?.BankId,
          TransactionId: docId,
          RecepientBankAccount: AccountHolderName,
          RecepientAccountId: AccountNumberAndEmail,
          SwiftCode: swiftCode,
          BankName: BankName,
          Country: nationalityValue,
          CurrencyTransferedIn: ExchangeFromCurrency,
          AmountTransfered: parseInt(amount),
          // ChargeToBePaid: chargeToPay,
          ChargeToBePaid: "",

          GrandTotal: parseInt(amount),
          // GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
          Type: "Wire Transfer",
          DebitOrCreditStatus: "Debit",
          DateCreated: dateSent,
          TransactionStatus: "Pending",
          TransactionNote: note,
          RoutingNumber: routingNumber,
          BankAddress: bankAddress,
        });

        //         const userTransactionRef = doc(db, `app_resources`, "admin");
        //         const docSnap = await getDoc(userTransactionRef);
        // docSnap.data()?.taxRate

        const userProfileRef = doc(
          db,
          `users_db`,
          userLoginDetailsObject?.AccountId
        );
        await updateDoc(userProfileRef, {
          [`${ExchangeFromCurrency}Balance`]: increment(-parseInt(amount, 10)),
        });

        // send email of pending transaction
        const userProfileSnapshot = await getDoc(userProfileRef);
        const updatedBalance =
          userProfileSnapshot.data()[`${ExchangeFromCurrency}Balance`];

        const formattedAmount = numeral(amount).format("0,0.00");

        const currentDate = moment();
        const formattedDate = currentDate.format("Do MMMM YYYY, HH:mm:ss");

        const emailContent = {
          transaction_id: docId,
          recepient_email: userLoginDetailsObject?.Email,
          transaction_date: formattedDate,
          amount: `${ExchangeFromCurrency} ${formattedAmount}`,
          description: `Wire transfer to account ending with ${AccountNumberAndEmail.slice(
            -4
          )}`,
          transaction_status: "Debit from",
          account_holder: userLoginDetailsObject?.Name,
          acc_no: AccountHolderName,
          cr_dr: "debit",
          receipient_accountid: AccountNumberAndEmail,
          swift_code: swiftCode,
          transactionAmount: numeral(amount).format("0,0.00"),
          taxRate: docSnap.data()?.taxRate,
          balance: numeral(updatedBalance).format("0,0.00"),
          currency: ExchangeFromCurrency,
          routing_number: routingNumber,
        };

        // const taxemailContent = {
        //   recepient_email: userLoginDetailsObject?.Email,
        //   transaction_date: formattedDate,
        //   transaction_id: docId,
        //   recepient_name: userLoginDetailsObject?.Name,
        //   // deducted_amount:
        //   //   parseInt(chargeToPay) < 50000
        //   //     ? "50,000"
        //   //     : numeral(chargeToPay).format("0,0.00"),
        //   // recepient_name: userLoginDetailsObject?.Name,
        //   // currency: ExchangeFromCurrency,
        // };

        await sendEmail(emailContent, "template_3todava");

        // await sendEmail(taxemailContent, "template_4s9671n");

        // await sendEmail(EmailContent, "template_ir9c1il");
        /// TAXATION EMAIL

        // const emailContentTaxMessage = {
        //   recepient_email: userLoginDetailsObject?.Email,
        //   to_name: "",
        //   date: formattedDate,
        //   amount: `${ExchangeFromCurrency} ${formattedAmount}`,
        //   description: `Tax on wire transaction at ${
        //     docSnap.data()?.taxRate * 100
        //   }% to account ending with ${AccountHolderName.slice(-4)}`,
        //   payment_method: `Bank account ending with ${userLoginDetailsObject?.BankId.slice(
        //     -4
        //   )} `,
        //   credit_status: "pending tax debited from",
        //   transaction_id: uuid,
        // };
        // await sendEmail(emailContentTaxMessage, "template_m97vd3r");

        await Swal.fire({
          icon: "success",
          title: "Awaiting security verification",
          text: "Your transaction will be complete in a few minutes",
          customClass: {
            container: "custom-swal-container",
          },
        });

        setIsSendingMoney(false);

        setExchangeFromCurrency("USD");
        setAmount(0);
        setAccountNumberAndEmail("");
        setAccountHolderName("");
        setNote("");
        setSwiftCode("");
        setBankName("");
        setCountrySelectedCode("");
        setNationalityValue("");
        setIsOtpSent(null);
        setIsOtpVerified(null);

        setRoutingNumber("");
        setBankAddress("");
      } else {
        setIsSendingMoney(false);

        setIsOtpVerified(false);
        // Swal.fire({
        //   icon: "warning",
        //   title: "Failed to verify OTP .",
        //   text: "Try again in a few minutes",
        //   customClass: {
        //     container: "custom-swal-container",
        //   },
        // });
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

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const uuid = v4();

      if (
        swiftCode.trim() === "".trim() ||
        ExchangeFromCurrency.trim() === "" ||
        amount === "" ||
        AccountNumberAndEmail.trim() === "" ||
        AccountHolderName.trim() === "" ||
        BankName.trim() === "" ||
        CountrySelectedCode.trim() === "" ||
        nationalityValue.trim() === "" ||
        routingNumber.trim() === "" ||
        bankAddress.trim() === ""
      ) {
        await Swal.fire({
          icon: "warning",
          title: "All fields are required",
          text: "Please fill all fields",
          customClass: {
            container: "custom-swal-container",
          },
        });
      } else {
        if (!isValid) {
          await Swal.fire({
            icon: "error",
            title: "Invalid SWIFT Code",
            text: `Please verify the swift code of recepient bank`,
            customClass: {
              container: "custom-swal-container",
            },
          });
        } else {
          if (swiftCode.slice(4, 6) !== CountrySelectedCode) {
            await Swal.fire({
              icon: "warning",
              title: "Unmatching SwiftCode and Nationality",
              text: `Select location of the bank`,
              customClass: {
                container: "custom-swal-container",
              },
            });
          } else {
            const charges = parseFloat(amount * 0.18);
            const amountInFLoat = parseFloat(amount);

            if (amountInFLoat <= 1000) {
              await Swal.fire({
                icon: "warning",
                title: "Invalid input amount",
                text: `We will like to inform you that per our offshore Financial regulation , your minimum initial transaction should range between ${ExchangeFromCurrency} 1,000 and ${ExchangeFromCurrency}10,000,000 for smooth transfer. \n If you have any questions or need further assistance, please do not hesitate to reach out to us at support@globaltuistsfinancialservices.com`,
                customClass: {
                  container: "custom-swal-container",
                },
              });

              const EmailContent = {
                to_name: userLoginDetailsObject?.Name,
                currency: ExchangeFromCurrency,
                to_email: userLoginDetailsObject?.Email,
              };
              await sendEmailOTPServerNoReply(EmailContent, "template_2htmukk");
            } else {
              const amountAndCharge = amountInFLoat;
              if (
                !userLoginDetailsObject?.[`${ExchangeFromCurrency}Balance`] ||
                userLoginDetailsObject?.[`${ExchangeFromCurrency}Balance`] <
                  amountAndCharge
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

              await setIsSendingMoney(true);

              // await sendOtp();
              await sendEmailOTP();

              setIsOtpVerified(false);

              await setIsSendingMoney(false);
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setIsSendingMoney(false);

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

  const handleNationalityValue = (value) => {
    setNationalityValue(value);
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

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div>
      <Card
        className=" pb-[5vh] h-[90vh] w-[100vw] md:w-[100%] md:h-[86vh] md:pb-[0vh]"
        style={{
          paddingTop: "1vh",
          overflowY: "scroll",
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
            <div>WIRE TRANSFER</div>
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div>
              <div>
                Bank Name <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                //   label="Outlined"
                value={BankName}
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
                onChange={(e) => {
                  setBankName(e.target.value);
                }}
              />
            </div>

            <div>
              <div>Note</div>
              <TextField
                // id="outlined-basic"
                // label="Outlined"
                value={note}
                variant="outlined"
                size="small"
                className="w-[65vw] md:w-[23vw]"
                required
                onChange={(e) => {
                  setNote(e.target.value);
                }}
              />
            </div>
          </div>
          <div className="flex flex-col gap-[0px] md:gap-[-6px] lg:gap-[30px]  md:flex-row ">
            <div>
              <div>
                Currency <span style={{ color: "red" }}>*</span>
              </div>
              <BasicSelect
                label=""
                selectedValue={ExchangeFromCurrency}
                defaultSelect={ExchangeFromCurrency}
                itemsArray={currencyArray}
                selectSize={"small"}
                required
                classWidth="23vw"
                onChange={(e) => {
                  setExchangeFromCurrency(e);
                }}
              />
            </div>
            <div>
              <div>
                Swift Code <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                required
                value={swiftCode}
                onChange={handleChange}
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
              />
            </div>
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div>
              <div>
                Account Number <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                value={AccountNumberAndEmail}
                required
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
                onChange={(e) => {
                  setAccountNumberAndEmail(e.target.value);
                }}
              />
            </div>
            <div>
              <div>
                Account Holder Name <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                value={AccountHolderName}
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
                required
                onChange={(e) => {
                  setAccountHolderName(e.target.value);
                }}
              />
            </div>
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row ">
            <div>
              <div>
                {" "}
                Routing Number <span style={{ color: "red" }}>*</span>{" "}
              </div>
              <TextField
                id="outlined"
                value={routingNumber}
                type="number"
                required
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
                onChange={(e) => {
                  setRoutingNumber(e.target.value);
                }}
              />
            </div>

            <div>
              <div>
                Bank Address <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                value={bankAddress}
                required
                // label="Outlined"
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
                onChange={(e) => {
                  setBankAddress(e.target.value);
                }}
              />
            </div>
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div>
              <div>
                Country <span style={{ color: "red" }}>*</span>
              </div>
              <CountrySelect
                selectSize={"small"}
                selectValue={handleNationalityValue}
                selectCountryCode={(code) => setCountrySelectedCode(code)}
                selectLabel="Bank Origin"
                defaultValue={nationalityValue}
                classValue="w-[65vw] md:w-[23vw]"
              />
            </div>
            <div>
              <div>
                Amount <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                value={amount}
                type="number"
                required
                // label="Outlined"
                variant="outlined"
                className="w-[65vw] md:w-[23vw]"
                onChange={(e) => {
                  setAmount(e.target.value);
                }}
              />
            </div>
          </div>

          {isOtpSent ? (
            <>
              {" "}
              <span style={{ width: "100%", textAlign: "center" }}>
                Input OTP sent to email: {userLoginDetailsObject?.Email}{" "}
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
                  className="w-[60vw] md:w-[30vw]"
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
                    await setIsSendingMoney(true);
                    verifyEmailOtp();
                  }}
                  sx={{ width: "10vw" }}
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
            </>
          ) : (
            ""
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2vw",
              fontSize: ".8em",
            }}
          >
            {" "}
            {isSendingMoney ? <CircularProgress /> : ""}{" "}
            {/* {AppResources?.taxRate * 100}% transaction charge will be applied */}
          </div>
          <Button
            disabled={
              isSendingMoney
                ? isSendingMoney
                : isOtpVerified == false
                ? true
                : false
            }
            onClick={onSubmit}
            sx={{ width: "40vw" }}
            variant="contained"
          >
            Submit
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default WireTransfer;
