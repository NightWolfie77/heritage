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

export default function InternalTransferTable({
  bodyArray,
  headArray,
  tableInputStyle,
  allusers,
}) {
  if (!bodyArray || bodyArray?.length === 0) {
    return null; // or return a message indicating no data
  }

  // Extract keys from the first object in the array
  const keys = Object.keys(bodyArray[0]);

  return (
    <TableContainer component={Paper}>
      <Table
        sx={{ ...tableInputStyle, minWidth: 700 }}
        aria-label="customized table"
      >
        <TableHead>
          <TableRow>
            <StyledTableCell style={{ width: "9vw" }}>User </StyledTableCell>
            <StyledTableCell align="justify">AC Number </StyledTableCell>
            <StyledTableCell align="justify">Currency</StyledTableCell>
            <StyledTableCell align="justify">Charges</StyledTableCell>

            <StyledTableCell align="justify">Transfered Amount</StyledTableCell>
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

            return (
              <StyledTableRow key={rowIndex}>
                <StyledTableCell
                  style={{
                    // minWidth: "7vw",
                    letterSpacing: "1px",
                    // maxWidth: "5vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                    display: "flex",
                    flexDirection: "column",
                  }}
                  align="justify"
                >
                  <Avatar
                    src={foundUser?.ProfileImage}
                    sx={{ width: 50, height: 50 }}
                  />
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
                  {ChargeToBePaid}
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
                  {AmountTransfered}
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
                    letterSpacing: "1px",
                    // width: "10vw",
                    fontSize: ".75em",
                    cursor: "pointer",
                    wordWrap: "break-word",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                    // display: "flex",
                  }}
                  align="justify"
                >
                  {/* <Button> Details </Button>
                  <Button> Approve </Button>
                  <Button> Reject </Button>
                  <Button> Details </Button>
                  <Button> Pending </Button> */}
                </StyledTableCell>
              </StyledTableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
