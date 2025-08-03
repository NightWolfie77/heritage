import {
  Button,
  Card,
  CircularProgress,
  Divider,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import BasicSelect from "../Components/Selects/BasicSelect";
import {
  AddAPhoto,
  AttachmentOutlined,
  Close,
  CloudUploadOutlined,
} from "@mui/icons-material";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { v4 } from "uuid";
import { selectLoginUserDetails } from "../statemanager/slices/LoginUserSlice";
import { useSelector } from "react-redux";
import moment from "moment/moment";
import { doc, setDoc } from "firebase/firestore";
import Swal from "sweetalert2";
import { db, storage } from "../Firebase/Firebase";

function ApplyFixedDeposit() {
  const fileInputRef = useRef(null);
  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const depositPlanArray = ["Basic", "Standard", "Professional"];
  const currencyArray = ["USD", "EUR", "GBP", "AUD", "CAD"];

  const [ExchangeFromCurrency, setExchangeFromCurrency] = useState("USD");
  const [amount, setAmount] = useState(0);

  const [DepositPlanSelected, setDepositPlanSelected] = useState("Basic");
  const [remarks, setRemarks] = useState("");
  const [fileName, setFileName] = React.useState([]);
  const [file, setFile] = React.useState([]);
  const [isTransactionStated, setIsTransactionStarted] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const files = e.dataTransfer.files;
    setFile([...file, ...files], "files");
    const fileNames = [];

    if (file.length > 10) {
      // setMaximumPicturesAlert(true);
    } else {
      for (let i = 0; i < files.length; i++) {
        // Getting a new id for each file
        // const fileId = v4();
        fileNames.push({
          name: files[i].name,
          size: files[i].size,
          // fileId: fileId,
          lastModified: files[i].lastModified,
          description: "",
          url: URL.createObjectURL(files[i]),
        });
      }

      // setFile([...file, ...files], "files");
      setFileName([...fileName, ...fileNames], "names");
      console.log(fileName, "Names", file);
    }
  };

  // DELETE Image selected
  const handleRemoveImageSelected = (index) => {
    const updatedFiles = [...file];
    updatedFiles.splice(index, 1);
    setFile(updatedFiles);

    const updatedFileNames = [...fileName];
    updatedFileNames.splice(index, 1);
    setFileName(updatedFileNames);
    console.log(file, "left");
  };

  const handleFileSelect = async (event) => {
    const files = event.target.files;
    const fileNames = [];
    console.log(files[0].name);
    await setFile([...file, ...files], "files");

    console.log(files, "SElECTEDF", file);

    if (file.length > 10 || files.length >= 9) {
      // setMaximumPicturesAlert(true);
      // if (file.length < 10) {
      //   ("Do nothing");
      // } else {
      //   setFile([]);
      // }
    } else {
      for (let i = 0; i < files.length; i++) {
        // const fileId = v4();
        fileNames.push({
          name: files[i].name,
          size: files[i].size,
          // fileId: fileId,
          lastModified: files[i]["lastModified"],
          description: "",
          url: URL.createObjectURL(files[i]),
        });
      }

      // setFile([...file, ...files], "files");
      setFileName([...fileName, ...fileNames], "names");
      console.log(fileName, "Names", file);
    }
  };

  useEffect(() => {
    console.log(file, "file");
    console.log(fileName, "fileNmae");
  }, [file, fileName]);

  const onSubmit = async () => {
    try {
      if (
        ExchangeFromCurrency === "" ||
        amount === "" ||
        DepositPlanSelected === "" ||
        remarks === "" ||
        file.length === 0
      ) {
        await Swal.fire({
          icon: "error",
          title: "All fields are required",
          text: "Please select and fill all fields",
          customClass: {
            container: "custom-swal-container",
          },
        });
      } else {
        setIsTransactionStarted(true);

        const uuid = v4();
        const dateSent = moment().format("YYYY-MM-DD HH:mm:ss");
        const chargeToPay = amount * 0.18;

        const uuidImageId = v4();

        const selectedFile = file[0];

        // alert(selectedFile?.name);

        const AttachedFileRef = ref(
          storage,
          `FixedDepositFiles/${selectedFile?.name + "-" + uuidImageId}`
        );
        // Upload the image
        await uploadBytes(AttachedFileRef, selectedFile);

        // Get the download URL
        const url = await getDownloadURL(AttachedFileRef);

        const selfRef = doc(
          db,
          `users_db/${userLoginDetailsObject?.AccountId}/Transactions`,
          uuid
        );

        await setDoc(selfRef, {
          userAccountId: userLoginDetailsObject?.AccountId,
          userBankAccount: userLoginDetailsObject?.BankId,
          TransactionId: uuid,
          CurrencyTransferedIn: ExchangeFromCurrency,
          AmountDeposited: parseInt(amount),
          Type: "Fixed Deposit",
          DebitOrCreditStatus: "Credit",
          DateCreated: dateSent,
          TransactionStatus: "Pending",
          TransactionNote: remarks,
          fileUrl: url ? url : "",
        });

        // TRSANSACTION TO ACCOUNT HOLDER
        const AdminRef = doc(db, `users_db/Admin/Transactions`, uuid);

        await setDoc(AdminRef, {
          userAccountId: userLoginDetailsObject?.AccountId,
          userBankAccount: userLoginDetailsObject?.BankId,
          TransactionId: uuid,
          CurrencyTransferedIn: ExchangeFromCurrency,
          AmountDeposited: parseInt(amount),
          Type: "Fixed Deposit",
          DebitOrCreditStatus: "Credit",
          DateCreated: dateSent,
          TransactionStatus: "Pending",
          TransactionNote: remarks,
          fileUrl: url ? url : "",
        });

        setAmount(0);
        setRemarks("");
        setRemarks("");
        setFile([]);
        setFileName([]);

        await Swal.fire({
          icon: "success",
          title: "Fixed Deposit Plan created successfully",
          // text: "Your transaction will be complete in a few minutes",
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
        title: "Error occured when applying for fixed deposit",
        text: "Please try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
      setIsTransactionStarted(false);
    }
  };

  return (
    <div>
      <Card
        className=" pb-[5vh] h-[90vh] w-[100vw] md:w-[100%] md:h-[86vh] md:pb-[0vh]"
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <div style={{ flex: ".1" }}>
          <div style={{ padding: "3%", paddingLeft: "6%", fontWeight: "300" }}>
            NEW FIXED DEPOSIT
          </div>
          <Divider />
        </div>
        <div
          style={{
            flex: ".9",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            // justifyContent: "center",
            alignItems: "center",
            paddingTop: "1vh",
          }}
        >
          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div>
              <div>
                Deposit Plan <span style={{ color: "red" }}>*</span>
              </div>
              <BasicSelect
                label=""
                selectedValue={DepositPlanSelected}
                defaultSelect={DepositPlanSelected}
                itemsArray={depositPlanArray}
                selectSize={"small"}
                required
                classWidth="23vw"
                onChange={(e) => {
                  // setExchangeFromCurrency(e);
                  setDepositPlanSelected(e);
                }}
              />
            </div>
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row  ">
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
                Deposit Amount <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                value={amount}
                type="number"
                onChange={(e) => {
                  let amount = e.target.value;
                  setAmount(amount);
                }}
                className="w-[65vw] md:w-[23vw]"
              />
            </div>
          </div>
          <div>
            <div>
              Remarks <span style={{ color: "red" }}>*</span>
            </div>
            <TextField
              id="textField"
              //   label="Outlined"
              value={remarks}
              variant="outlined"
              className="w-[65vw] md:w-[50vw]"
              onChange={(e) => {
                setRemarks(e.target.value);
              }}
            />
          </div>
          <div>
            <div>
              Attachment <span style={{ color: "red" }}>*</span>
            </div>
            {fileName.length === 0 ? (
              <div
                className=" h-[15vh] w-[65vw] md:w-[50vw]  md:h-[15vh]      sm:flex sm:justify-center sm:items-center sm:self-center  "
                style={{
                  border: "2px dotted",
                  borderRadius: "1vw",
                  // width: "23vw",
                  // height: "15vh",
                  // display: "flex",
                  // justifyContent: "center",
                  // alignSelf: "center",
                  // alignItems: "center",
                  // marginTop: "2.5vh",
                }}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyItems: "baseline",
                    gap: 10,
                  }}
                >
                  <CloudUploadOutlined />
                  <Typography sx={{ fontWeight: "600" }}>
                    Select or drag a file
                  </Typography>
                </div>

                {/* ref input */}
                <div>
                  <input
                    type="file"
                    // accept=".jpg, .jpeg, .png"
                    // multiple
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    style={{ display: "none" }}
                  />
                </div>
              </div>
            ) : (
              fileName.map((data, i) => (
                <div
                  key={i}
                  className="sm:w-[35vw] md:w-[25vw] "
                  style={{
                    // width: "9vw",
                    height: "15vh",
                    marginTop: "3vh",
                    // backgroundImage: `url(${data.url})`,
                    backgroundSize: "cover",
                    borderRadius: "5%",
                    marginBottom: "1vh",
                    marginRight: "1.65vw",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}

                  // key={index}
                >
                  <IconButton
                    onClick={() => {
                      handleRemoveImageSelected(i);
                      // alert(`clicked ${i}`);
                    }}
                    className="sm:left-[30vw] md:left-[10vw] "
                    sx={{
                      postion: "absolute",
                      width: 20,
                      height: 20,
                      color: "red",
                      // backgroundColor: "white",
                      // left: "10vw",
                    }}
                  >
                    <Close />
                  </IconButton>
                  <IconButton
                    onClick={() => {
                      // const fileURL = URL.createObjectURL(selectedFile);
                      window.open(data?.url, "_blank");
                    }}
                  >
                    <AttachmentOutlined sx={{ fontSize: "3em" }} />
                  </IconButton>
                  fileName:{" "}
                  <span
                    onClick={() => {
                      // const fileURL = URL.createObjectURL(selectedFile);
                      window.open(data?.url, "_blank");
                    }}
                    style={{ fontSize: ".9em" }}
                  >
                    {" "}
                    {data?.name}{" "}
                  </span>
                </div>
              ))
            )}
          </div>

          {isTransactionStated === true ? <CircularProgress /> : ""}

          <Button
            disabled={isTransactionStated}
            onClick={onSubmit}
            sx={{ width: "10vw", marginTop: "2vh" }}
            variant="contained"
          >
            Submit
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default ApplyFixedDeposit;
