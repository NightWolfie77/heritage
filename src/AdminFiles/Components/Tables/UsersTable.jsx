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
import { AttachmentOutlined, Phone } from "@mui/icons-material";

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

export default function UsersTable({ bodyArray, headArray, tableInputStyle }) {
  if (!bodyArray || bodyArray?.length === 0) {
    return null; // or return a message indicating no data
  }

  // Extract keys from the first object in the array

  return (
    <TableContainer component={Paper}>
      <Table
        sx={{ ...tableInputStyle, minWidth: 700 }}
        aria-label="customized table"
      >
        <TableHead>
          <TableRow>
            <StyledTableCell style={{ width: "9vw" }}> Image </StyledTableCell>
            <StyledTableCell align="justify">AC Number </StyledTableCell>
            <StyledTableCell align="justify">Name</StyledTableCell>
            <StyledTableCell align="justify">Email</StyledTableCell>

            <StyledTableCell align="justify">Phone</StyledTableCell>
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
              AccountId,
              BankId,
              Name,
              Email,
              PhoneNumber,
              ProfileImage,
              // Status,
            } = data || {};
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
                  <Avatar sx={{ width: 45, height: 45 }} src={ProfileImage} />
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
                  {BankId}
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
                  {Name?.length > 18 ? (
                    <Tooltip
                      // style={{ zIndex: "10000" }}
                      title={Name}
                    >
                      {Name?.slice(0, 19)}...{" "}
                    </Tooltip>
                  ) : (
                    Name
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
                  {Email?.length > 18 ? (
                    <Tooltip
                      // style={{ zIndex: "10000" }}
                      title={Email}
                    >
                      {Email?.slice(0, 19)}...{" "}
                    </Tooltip>
                  ) : (
                    Email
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
                  {PhoneNumber}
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
                  Active
                  {/* {Status ? "" } */}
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
