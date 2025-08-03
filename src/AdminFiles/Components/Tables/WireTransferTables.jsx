import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Avatar, Button, IconButton, Tooltip } from "@mui/material";
import { AttachmentOutlined } from "@mui/icons-material";
import { doc, updateDoc, increment, getDoc } from "firebase/firestore";
import { db } from "../../../Firebase/Firebase";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";
import numeral from "numeral";
import moment from "moment/moment";
import { v4 } from "uuid";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.action.hover,
    color: theme.palette.common.black,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    // backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function WireTransferTable({
  bodyArray,
  headArray,
  tableInputStyle,
  allusers,
}) {
  if (!bodyArray || bodyArray?.length === 0) {
    return null; // or return a message indicating no data
  }

  const sendEmail = async (emailContent) => {
    emailjs
      .send("service_iiowpjk", "template_7e7pm8t", emailContent, {
        publicKey: "bL5M1Ag3Tp4MwPzEr",
      })
      .then(
        () => {
          alert("message sent successfully");
        },
        (error) => {
          alert("message failed");
          console.error(error.text);
        }
      );
  };

  const sendEmailTransOrTax = async (emailContent, emailTemplateId) => {
    emailjs
      .send("service_ekobywl", emailTemplateId, emailContent, {
        publicKey: "xZTflqkqI0UwqnTnm",
      })
      .then(
        () => {
          Swal.fire({
            icon: "success",
            title: "Email Message Sent Successfully",
            customClass: {
              container: "custom-swal-container",
            },
          });
        },
        (error) => {
          alert("message failed");
          console.error(error.text);
        }
      );
  };

  const sendFinCenRejectionEmail = async (emailContent, emailTemplateId) => {
    emailjs
      .send("service_f2l2j7v", emailTemplateId, emailContent, {
        publicKey: "-6EKSq0mTg6B7cq9M",
      })
      .then(
        () => {
          Swal.fire({
            icon: "success",
            title: "Email Message Sent Successfully",
            customClass: {
              container: "custom-swal-container",
            },
          });
        },
        (error) => {
          alert("message failed");
          // template_x659jd8
          console.error(error.text);
        }
      );
  };
  ///

  // Extract keys from the first object in the array
  const keys = Object.keys(bodyArray[0]);

  function generateDocumentIdFromUUID(uuid) {
    // Extract only the digits (0-9)
    const digits = uuid.replace(/\D/g, ""); // \D matches anything that's not a digit

    // Take the first 10 digits
    const docId = digits.slice(0, 6);

    // Add the prefix '1011' to the front
    const customDocId = "87" + docId;

    return customDocId;
  }

  return (
    <TableContainer component={Paper}>
      <Table
        // stickyHeader
        sx={{ ...tableInputStyle, minWidth: 700 }}
        aria-label="customized table"
      >
        <TableHead>
          <TableRow>
            <StyledTableCell style={{ width: "9vw" }}>User </StyledTableCell>
            <StyledTableCell align="justify">AC Number </StyledTableCell>
            <StyledTableCell align="justify">Currency</StyledTableCell>
            <StyledTableCell align="justify">Grand Total</StyledTableCell>

            <StyledTableCell align="justify">Bank</StyledTableCell>
            <StyledTableCell align="justify" style={{ width: "7vw" }}>
              Status
            </StyledTableCell>
            <StyledTableCell style={{ width: "17vw" }} align="justify">
              Action
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody sx={{ overflowY: "scroll" }}>
          {bodyArray?.map((data, rowIndex) => {
            const {
              SenderAccountId,
              SenderBankAccount,
              TransactionId,
              RecepientBankAccount,
              RecepientAccountId,
              SwiftCode,
              BankName,
              Country,
              CurrencyTransferedIn,
              AmountTransfered,
              ChargeToBePaid,
              GrandTotal,
              Type,
              DebitOrCreditStatus,
              DateCreated,
              TransactionStatus,
              TransactionNote,
            } = data || {};

            const foundUser = allusers?.find(
              (data) => data?.AccountId === SenderAccountId
            );

            const taxemailContent = {
              recepient_email: foundUser?.Email,
              transaction_date: DateCreated,
              transaction_id: TransactionId,
              recepient_name: foundUser?.Name,
              // deducted_amount:
              //   parseInt(chargeToPay) < 50000
              //     ? "50,000"
              //     : numeral(chargeToPay).format("0,0.00"),
              // recepient_name: userLoginDetailsObject?.Name,
              // currency: ExchangeFromCurrency,
            };

            return (
              <StyledTableRow key={rowIndex}>
                <StyledTableCell
                  style={
                    {
                      // minWidth: "7vw",
                      // letterSpacing: "1px",
                      // // maxWidth: "5vw",
                      // fontSize: ".75em",
                      // cursor: "pointer",
                      // wordWrap: "break-word",
                      // wordBreak: "break-word",
                      // whiteSpace: "normal",
                      // display: "flex",
                      // flexDirection: "column",
                      // height: "25vh",
                    }
                  }
                  align="justify"
                >
                  {/* {SenderAccountId?.length > 30 ? (
                    <Tooltip
                      style={{ zIndex: "10000" }}
                      title={SenderAccountId}
                    >
                      {SenderAccountId?.slice(0, 31)}...{" "}
                    </Tooltip>
                  ) : (
                    SenderAccountId
                  )} */}

                  <Avatar
                    src={foundUser?.ProfileImage}
                    sx={{ width: 50, height: 50 }}
                  />

                  <br />
                  {/* <div style={{ marginTop: "1vh" }}>Email</div> */}
                </StyledTableCell>

                <StyledTableCell
                  style={{
                    // minWidth: "4vw",
                    // letterSpacing: "1px",
                    // maxWidth: "5vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                  align="justify"
                >
                  {SenderBankAccount?.length > 18 ? (
                    <Tooltip
                      style={{ zIndex: "10000" }}
                      title={SenderBankAccount}
                    >
                      {SenderBankAccount?.slice(0, 19)}...{" "}
                    </Tooltip>
                  ) : (
                    SenderBankAccount
                  )}
                </StyledTableCell>

                <StyledTableCell
                  style={{
                    // minWidth: "4vw",
                    letterSpacing: "1px",
                    // maxWidth: "5vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                  align="justify"
                >
                  {CurrencyTransferedIn}
                </StyledTableCell>

                <StyledTableCell
                  style={{
                    // minWidth: "4vw",
                    letterSpacing: "1px",
                    // maxWidth: "5vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                  align="justify"
                >
                  {GrandTotal}
                </StyledTableCell>

                <StyledTableCell
                  style={{
                    // minWidth: "4vw",
                    letterSpacing: "1px",
                    // maxWidth: "5vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                  align="justify"
                >
                  {BankName}
                </StyledTableCell>

                <StyledTableCell
                  style={{
                    // minWidth: "4vw",
                    letterSpacing: "1px",
                    // maxWidth: "5vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                  align="justify"
                >
                  {TransactionStatus}
                </StyledTableCell>

                <StyledTableCell
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    height: "18vh",
                    gap: "1vw",
                  }}
                  align="justify"
                >
                  {/* <Button> Details </Button>
                  <Button> Approve </Button>
                  <Button> Reject </Button>
                  <Button> Details </Button>
                  <Button> Pending </Button> */}

                  <div>
                    <Button
                      style={{ height: "5vh", textTransform: "none" }}
                      variant="outlined"
                      color="error"
                      onClick={async () => {
                        try {
                          const userTransactionRef = doc(
                            db,
                            `users_db/${SenderAccountId}/Transactions`,
                            TransactionId
                          );

                          const AdminTransactionRef = doc(
                            db,
                            `users_db/Admin/Transactions`,
                            TransactionId
                          );

                          const docSnap = await getDoc(userTransactionRef);

                          if (
                            !docSnap.data()?.TransactionStatus ||
                            docSnap.data()?.TransactionStatus === "Completed" ||
                            docSnap.data()?.TransactionStatus === "Rejected"
                          ) {
                            await Swal.fire({
                              icon: "error",
                              title: "Transaction completed already",
                              customClass: {
                                container: "custom-swal-container",
                              },
                            });
                            return;
                          }

                          await updateDoc(userTransactionRef, {
                            TransactionStatus: "Rejected",
                          });

                          const userProfileRef = doc(
                            db,
                            `users_db`,
                            SenderAccountId
                          );
                          await updateDoc(userProfileRef, {
                            [`${CurrencyTransferedIn}Balance`]: increment(
                              parseInt(AmountTransfered, 10)
                            ),
                          });

                          // AmountTransfered
                          // GrandTotal

                          await new Promise((resolve) =>
                            setTimeout(resolve, 900)
                          ); // 1.5 second delay

                          await updateDoc(AdminTransactionRef, {
                            TransactionStatus: "Rejected",
                          });

                          const currentDate = moment();
                          const formattedDate =
                            currentDate.format("Do MMMM YYYY");
                          const formattedAmount =
                            numeral(GrandTotal).format("0,0.00");

                          const uuid = v4();

                          const refNo = generateDocumentIdFromUUID(uuid);

                          const emailContent = {
                            email: foundUser?.Email,
                            recepient_name: foundUser?.Name,
                            ref_number: refNo,
                            reply_to:
                              "support@globaltuistsfinancialservices.com",
                            // transaction_id: TransactionId,
                          };

                          await sendFinCenRejectionEmail(
                            emailContent,
                            "template_x659jd8"
                          );

                          await Swal.fire({
                            icon: "success",
                            title: "Transaction rejected successfully",
                            customClass: {
                              container: "custom-swal-container",
                            },
                          });
                        } catch (error) {
                          console.error(error);
                          await Swal.fire({
                            icon: "error",
                            title: "Transaction completed already",
                            customClass: {
                              container: "custom-swal-container",
                            },
                          });
                        }
                      }}
                    >
                      Reject
                    </Button>
                  </div>

                  <div>
                    <Button
                      style={{ height: "5vh", textTransform: "none" }}
                      variant="contained"
                      color="success"
                      onClick={async () => {
                        try {
                          const userTransactionRef = doc(
                            db,
                            `users_db/${SenderAccountId}/Transactions`,
                            TransactionId
                          );

                          const AdminTransactionRef = doc(
                            db,
                            `users_db/Admin/Transactions`,
                            TransactionId
                          );

                          const docSnap = await getDoc(userTransactionRef);
                          await new Promise((resolve) =>
                            setTimeout(resolve, 1000)
                          ); // 1.5 second delay

                          console.log(docSnap.data(), "consolelogo");

                          if (
                            !docSnap.data()?.TransactionStatus ||
                            docSnap.data()?.TransactionStatus === "Completed" ||
                            docSnap.data()?.TransactionStatus === "Rejected"
                          ) {
                            await Swal.fire({
                              icon: "error",
                              title: "Transaction completed already",
                              customClass: {
                                container: "custom-swal-container",
                              },
                            });
                            return;
                          }

                          const totalAmount = GrandTotal;

                          await new Promise((resolve) =>
                            setTimeout(resolve, 1000)
                          ); // 1.5 second delay

                          // TRANSACTION TO ACCOUNT HOLDER
                          await updateDoc(userTransactionRef, {
                            TransactionStatus: "Completed",
                          });

                          await new Promise((resolve) =>
                            setTimeout(resolve, 900)
                          ); // 1.5 second delay

                          await updateDoc(AdminTransactionRef, {
                            TransactionStatus: "Completed",
                          });

                          await Swal.fire({
                            icon: "success",
                            title: "Transaction completed successfully",
                            customClass: {
                              container: "custom-swal-container",
                            },
                          });

                          const currentDate = moment();
                          const formattedDate =
                            currentDate.format("Do MMMM YYYY");

                          const charge = GrandTotal - AmountTransfered;

                          const formattedAmount =
                            numeral(GrandTotal).format("0,0.00");
                          const emailContent = {
                            recepient_email: foundUser?.Email,
                            to_name: "",
                            date: formattedDate,
                            amount: `${CurrencyTransferedIn} ${formattedAmount}`,
                            description: `Wire transfer to account ending with ${RecepientBankAccount.slice(
                              -4
                            )}`,
                            payment_method: `Bank account ending with ${SenderAccountId.slice(
                              -4
                            )} `,
                            credit_status: "debited from",
                            transaction_id: TransactionId,
                          };

                          sendEmail(emailContent);

                          // AmountTransfered
                          // GrandTotal

                          // const emailContentForTax = {
                          //   recepient_email: foundUser?.Email,
                          //   to_name: "",
                          //   date: formattedDate,
                          //   amount: `${CurrencyTransferedIn} ${formattedAmount}`,
                          //   description: `Your following transaction has been rejected`,
                          //   payment_method: `Bank account ending with ${SenderAccountId.slice(
                          //     -4
                          //   )} `,
                          //   credit_status: "debited from",
                          //   transaction_id: TransactionId,
                          // };
                        } catch (error) {
                          console.error(error);
                          await Swal.fire({
                            icon: "error",
                            title:
                              "Error occurred during approval. Please try again later.",
                            customClass: {
                              container: "custom-swal-container",
                            },
                          });
                        }
                      }}
                    >
                      Approve
                    </Button>
                  </div>

                  <div>
                    <Button
                      style={{ height: "5vh", textTransform: "none" }}
                      variant="outlined"
                      color="secondary"
                    >
                      Details
                    </Button>
                  </div>

                  <div>
                    <Button
                      style={{ height: "5vh", textTransform: "none" }}
                      variant="outlined"
                      color="warning"
                      onClick={async () => {
                        await sendEmailTransOrTax(
                          taxemailContent,
                          "template_4s9671n"
                        );
                      }}
                    >
                      Send Tax Email
                    </Button>
                  </div>
                </StyledTableCell>
              </StyledTableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
