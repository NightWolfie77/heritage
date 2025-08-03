import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { IconButton, Tooltip } from "@mui/material";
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

export default function BasicTable({ bodyArray, headArray, tableInputStyle }) {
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
            {headArray?.map((data, key) => (
              <StyledTableCell
                style={{
                  minWidth: "4vw",
                  maxWidth: "5vw",
                  fontSize: ".8em",
                  letterSpacing: "1px",
                }}
                key={key}
                align="justify"
              >
                {" "}
                {data}{" "}
              </StyledTableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody sx={{ overflowY: "scroll" }}>
          {bodyArray.map((row, rowIndex) => (
            <StyledTableRow key={rowIndex}>
              {keys.map((key) => {
                const cellValue = row[key]?.toString() || ""; // Ensure cellValue is a string

                return cellValue.includes(
                  "https://firebasestorage.googleapis.com"
                ) ? (
                  <StyledTableCell
                    style={{
                      minWidth: "4vw",
                      letterSpacing: "1px",
                      maxWidth: "5vw",
                      fontSize: ".75em",
                      cursor: "pointer",
                      wordWrap: "break-word",
                      wordBreak: "break-word",
                      whiteSpace: "normal",
                    }}
                    key={key}
                    align="justify"
                  >
                    <IconButton
                      onClick={() => {
                        // const fileURL = URL.createObjectURL(selectedFile);
                        window.open(cellValue, "_blank");
                      }}
                    >
                      <AttachmentOutlined sx={{ fontSize: "1.2em" }} />
                    </IconButton>
                  </StyledTableCell>
                ) : (
                  <StyledTableCell
                    style={{
                      minWidth: "4vw",
                      letterSpacing: "1px",
                      maxWidth: "5vw",
                      fontSize: ".75em",
                      cursor: "pointer",
                      wordWrap: "break-word",
                      wordBreak: "break-word",
                      whiteSpace: "normal",
                    }}
                    key={key}
                    align="justify"
                  >
                    {cellValue.length > 30 ? (
                      <Tooltip style={{ zIndex: "10000" }} title={cellValue}>
                        {cellValue.slice(0, 31)}...{" "}
                      </Tooltip>
                    ) : (
                      cellValue
                    )}
                  </StyledTableCell>
                );
              })}
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
