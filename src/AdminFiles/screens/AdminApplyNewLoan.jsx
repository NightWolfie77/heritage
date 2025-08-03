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
import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

function AdminApplyNewLoan() {
  const currencyArray = ["USD", "EUR", "GBP", "AUD", "CAD"];
  const loanProductsArray = [
    "Student Loan",
    "Business Loan",
    "Enterprise Loan",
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

  const [loanProductSelected, setLoanProductSelected] =
    useState("Student Loan");

  const [ReceivedUserObject, setReceivedUserObject] = useState({});
  const [SelectedUser, setSelectedUser] = useState("");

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

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const files = e.dataTransfer.files;

    // Check if any file size is greater than 1MB (1MB = 1048576 bytes)
    const oversizedFiles = Array.from(files).some(
      (file) => file.size > 1048576
    );

    if (oversizedFiles) {
      Swal.fire({
        icon: "error",
        title: "File exceeds 1MB size limit",
        text: "Please upload files below 1MB",
        customClass: {
          container: "custom-swal-container",
        },
      });
      return;
    }

    const fileNames = [];
    setFile([...file, ...files], "files");

    if (file.length > 10) {
      // setMaximumPicturesAlert(true);
    } else {
      for (let i = 0; i < files.length; i++) {
        fileNames.push({
          name: files[i].name,
          size: files[i].size,
          lastModified: files[i].lastModified,
          description: "",
          url: URL.createObjectURL(files[i]),
        });
      }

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

    // Check if any file size is greater than 1MB (1MB = 1048576 bytes)
    const oversizedFiles = Array.from(files).some(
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

    console.log(files[0].name);
    await setFile([...file, ...files], "files");
    console.log(files, "SElECTEDF", file);

    if (file.length > 10 || files.length >= 9) {
      // Uncomment these lines if you want to handle max files logic
      // setMaximumPicturesAlert(true);
      // if (file.length < 10) {
      //   // Do nothing
      // } else {
      //   setFile([]);
      // }
    } else {
      for (let i = 0; i < files.length; i++) {
        fileNames.push({
          name: files[i].name,
          size: files[i].size,
          lastModified: files[i]["lastModified"],
          description: "",
          url: URL.createObjectURL(files[i]),
        });
      }

      // Uncomment this line if you want to reset file array
      setFile([...file, ...files], "files");
      setFileName([...fileName, ...fileNames], "names");
      console.log(fileName, "Names", file);
    }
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

      if (ExchangeFromCurrency === "" || amount === "" || file.length === 0) {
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
            title: "Loan amount error",
            text: `Please request loan amount greater than ${ExchangeFromCurrency} 100`,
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
          `LoanFiles/${selectedFile?.name + "-" + uuidImageId}`
        );
        // Upload the image
        await uploadBytes(AttachedFileRef, selectedFile);

        // Get the download URL
        const url = await getDownloadURL(AttachedFileRef);

        const selfRef = doc(db, `users_db/${SelectedUser}/Transactions`, uuid);

        await setDoc(selfRef, {
          userAccountId: ReceivedUserObject?.AccountId,
          userBankAccount: ReceivedUserObject?.BankId,
          TransactionId: uuid,
          CurrencyBorrowedIn: ExchangeFromCurrency,
          LoanAmount: parseInt(amount),
          Type: "Loan",
          DebitOrCreditStatus: "Credit",
          DateCreated: dateSent,
          TransactionStatus: "Pending",
          LoanDefaultStats: "none",
          TransactionNote: remarks,
          loanFileUrl: url ? url : "",
          loanDescription: description,
          loanProduct: loanProductSelected,
        });

        // TRSANSACTION TO ACCOUNT HOLDER
        const AdminRef = doc(db, `users_db/Admin/Transactions`, uuid);

        await setDoc(AdminRef, {
          userAccountId: ReceivedUserObject?.AccountId,
          userBankAccount: ReceivedUserObject?.BankId,
          TransactionId: uuid,
          CurrencyBorrowedIn: ExchangeFromCurrency,
          LoanAmount: parseInt(amount),
          Type: "Loan",
          DebitOrCreditStatus: "Credit",
          DateCreated: dateSent,
          TransactionStatus: "Pending",
          LoanDefaultStats: "none",
          TransactionNote: remarks,
          loanFileUrl: url ? url : "",
          loanDescription: description,
          loanProduct: loanProductSelected,
        });

        setAmount(0);
        setRemarks("");
        setDescription("");
        setFile([]);
        setFileName([]);

        await Swal.fire({
          icon: "success",
          title: "Loan successfully applied ",
          text: "Your transaction will be complete after successful review",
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
        title: "Error occured when applying for loan",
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
                Apply New Loan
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
                        Loan Product <span style={{ color: "red" }}>*</span>
                      </div>
                      <BasicSelect
                        label=""
                        defaultSelect={loanProductSelected}
                        itemsArray={loanProductsArray}
                        selectSize={"small"}
                        inputStyle={{ width: "30vw" }}
                        onChange={(e) => {
                          setLoanProductSelected(e);
                        }}
                      />
                      <div>
                        First Payment Date{" "}
                        <span style={{ color: "red" }}>*</span>
                      </div>
                      <TextField
                        id="outlined"
                        // label="Outlined" Remarks
                        variant="outlined"
                        disabled
                        value={moment().add(1, "months").format("YYYY-MM-DD")}
                        sx={{ width: "30vw" }}
                      />
                      <div>Remarks</div>
                      <TextField
                        id="textField"
                        //   label="Outlined"
                        value={remarks}
                        size="small"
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
                      <div>Attachment</div>

                      {fileName.length === 0 ? (
                        <div
                          className="md:w-[30vw]  md:h-[15vh]      sm:flex sm:justify-center sm:items-center sm:self-center  sm:h-[10vh] sm:w-[100%]"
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
                      onClick={onSubmit}
                      disabled={isTransactionStated}
                      sx={{ width: "20vw" }}
                      variant="contained"
                    >
                      Submit Application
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
                      Applied Amount <span style={{ color: "red" }}>*</span>
                    </div>
                    <TextField
                      id="outlined"
                      // label="Outlined"
                      variant="outlined"
                      type="number"
                      onChange={(e) => {
                        let amount = e.target.value;
                        setAmount(amount.toString());
                      }}
                      sx={{ width: "30vw" }}
                    />
                    <div>Description</div>
                    <TextField
                      id="textField"
                      //   label="Outlined"
                      value={description}
                      size="small"
                      variant="outlined"
                      multiline
                      label={
                        <span
                          style={{
                            color: description.length == 60 ? "red" : "black",
                          }}
                        >
                          {description.length}/60
                        </span>
                      }
                      InputProps={{ inputProps: { maxLength: 60 } }}
                      // rows={2}
                      maxRows={4}
                      sx={{ width: "30vw" }}
                      onChange={(e) => {
                        setDescription(e.target.value);
                      }}
                    />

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

export default AdminApplyNewLoan;
