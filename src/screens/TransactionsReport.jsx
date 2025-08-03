import {
  Button,
  Card,
  CircularProgress,
  Divider,
  Pagination,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { selectLoginUserDetails } from "../statemanager/slices/LoginUserSlice";
import { useSelector } from "react-redux";
import { db } from "../Firebase/Firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import BasicTable from "../Components/Tables/BasicTable";
import BasicSelect from "../Components/Selects/BasicSelect";

function TransactionsReport() {
  const tableTitles = [
    "Id",
    "Date",
    "Currency",
    "Grand Total",
    "Transaction Amount",
    "DR/CR",
    "Recepient AC.",
    "Swift Code",
    "Type",
    "Status",
    "Charges",
    // "Notes",
    // "Added File",
  ];

  // NOTE CHANGE LoanFIleURL to fileUrl

  //  change all notes TransactionNote, and loanDectriontis to Description ,
  // add date created
  // Add ChargeToBePaid to all transactions

  // wire

  // await setDoc(selfRef, {
  //   SenderAccountId: userLoginDetailsObject?.AccountId,
  //   SenderBankAccount: userLoginDetailsObject?.BankId,
  //   TransactionId: uuid,
  //   RecepientBankAccount: AccountHolderName,
  //   RecepientAccountId: AccountNumberAndEmail,
  //   SwiftCode: swiftCode,
  //   BankName: BankName,
  //   Country: nationalityValue,
  //   CurrencyTransferedIn: ExchangeFromCurrency,
  //   AmountTransfered: parseInt(amount),
  //   ChargeToBePaid: chargeToPay,
  //   GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
  //   Type: "Wire Transfer",
  //   DebitOrCreditStatus: "Debit",
  //   DateCreated: dateSent,
  //   TransactionStatus: "Pending",
  //   TransactionNote: note,
  // });

  // transfer

  // await setDoc(selfRef, {
  //   SenderAccountId: userLoginDetailsObject?.AccountId,
  //   SenderBankAccount: userLoginDetailsObject?.BankId,
  //   TransactionId: uuid,
  //   RecepientBankAccount: allRetrievedUsers[0]?.BankId,
  //   RecepientAccountId: allRetrievedUsers[0]?.AccountId,
  //   RecepientEmail: allRetrievedUsers[0]?.Email,
  //   RecepientName: allRetrievedUsers[0]?.Name,
  //   CurrencyTransferedIn: ExchangeFromCurrency,
  //   AmountTransfered: parseInt(amount),
  //   ChargeToBePaid: chargeToPay,
  //   GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
  //   Type: "Transfer",
  //   DebitOrCreditStatus: "Debit",
  //   DateCreated: dateSent,
  //   TransactionStatus: "Pending",
  //   TransactionNote: note,
  // });

  // fixed deposit

  // await setDoc(AdminRef, {
  //   userAccountId: userLoginDetailsObject?.AccountId,
  //   userBankAccount: userLoginDetailsObject?.BankId,
  //   TransactionId: uuid,
  //   CurrencyTransferedIn: ExchangeFromCurrency,
  //   AmountDeposited: parseInt(amount),
  //   Type: "Fixed Deposit",
  //   DebitOrCreditStatus: "Credit",
  //   DateCreated: dateSent,
  //   TransactionStatus: "Pending",
  //   TransactionNote: remarks,
  //   fileUrl: url ? url : "",
  // });

  const [receivedTransactionsArray, setReceivedTransactionsArray] = useState(
    []
  );
  const [UsersPerPage, setUsersPerPage] = useState(3);

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);
  const {
    status,
    data: TransactionsArray,
    error,
    refetch: fetchTransactions,
    isFetching: isTransactionsFetching,
  } = useQuery({
    queryKey: ["fetchTransactions"],
    queryFn: async () => {
      try {
        const connectionsRef = collection(
          db,
          `users_db/${userLoginDetailsObject?.AccountId}/Transactions`
        );

        // Get the documents from Firestore
        const snapshot = await getDocs(connectionsRef);

        // Map through the snapshot docs to extract specific fields
        const queryConnectionsSnap = snapshot.docs.map((doc) => {
          const {
            TransactionId,
            DateCreated,
            CurrencyTransferedIn,
            GrandTotal,
            LoanAmount,
            AmountTransfered,
            RecepientBankAccount,
            SwiftCode,
            Type,
            TransactionStatus,
            ChargeToBePaid,
            TransactionNote,
            loanDescription,
            CurrencyDepositedIn,
            DepositAmount,
            fileUrl,
            DebitOrCreditStatus,
            AmountDeposited,
            CurrencyWithdrewFrom,
            WithdrawalAmount,
            userBankAccount,
            RecepientAccountId,
          } = doc.data();

          return {
            TransactionId,
            DateCreated,
            CurrencyTransferedIn:
              CurrencyTransferedIn ||
              CurrencyWithdrewFrom ||
              CurrencyDepositedIn,
            GrandTotal: GrandTotal || DepositAmount,
            TansactionAmount:
              LoanAmount ||
              AmountTransfered ||
              AmountDeposited ||
              WithdrawalAmount ||
              DepositAmount ||
              "",
            DebitOrCreditStatus,
            Recepient:
              RecepientAccountId ||
              RecepientBankAccount ||
              userBankAccount ||
              "",
            SwiftCode: SwiftCode,
            Type,
            TransactionStatus,
            ChargeToBePaid,
            Description: loanDescription || TransactionNote || "",
            fileUrl,
          };
        });
        queryConnectionsSnap.sort(
          (a, b) => new Date(b.DateCreated) - new Date(a.DateCreated)
        );

        return queryConnectionsSnap;
      } catch (error) {
        console.log(error);
      }
    },
    refetchOnWindowFocus: false,
    // refetchOnMount: false,
  });

  const [currentPage, setCurrentPage] = useState(1);

  const getTotalPages = () =>
    Math.ceil(receivedTransactionsArray?.length / UsersPerPage);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const getTransactionssPerPage = () => {
    const startIndex = (currentPage - 1) * UsersPerPage;
    const endIndex = startIndex + UsersPerPage;
    return receivedTransactionsArray?.slice(startIndex, endIndex);
  };

  useEffect(() => {
    setReceivedTransactionsArray(TransactionsArray);
  }, [TransactionsArray]);

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "85vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            flex: ".1",
            // background: "red",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: "10px",
          }}
        >
          <div style={{ fontWeight: "bold", fontSize: 18 }}>
            My Transactions
          </div>
          {/* <Button variant="contained">Apply new fixed deposit</Button> */}
        </div>

        <Divider />
        <div
          style={{
            flex: ".1",
            // background: "yellow",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: "10px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
            }}
          >
            <div style={{ fontSize: ".85em" }}>Items per page</div>
            <BasicSelect
              defaultSelect={UsersPerPage}
              onChange={(e) => {
                setUsersPerPage(e);
              }}
              selectSize={"small"}
              itemsArray={[3, 10, 50]}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
            }}
          >
            <div>search</div>
            <TextField id="searchbasic" variant="outlined" />
          </div>
        </div>

        <div
          style={{
            flex: ".73",
            // background: "green",
            overflowY: "auto",
            paddingTop: 15,
            padding: 15,
          }}
        >
          {/* // Table */}

          {isTransactionsFetching ? (
            <CircularProgress style={{ placeSelf: "center" }} />
          ) : receivedTransactionsArray?.length === 0 ? (
            <div style={{ textAlign: "center" }}> No transaction found </div>
          ) : (
            <BasicTable
              tableInputStyle={{ maxHeight: "50vh" }}
              headArray={tableTitles}
              bodyArray={getTransactionssPerPage()}
            />
          )}
        </div>

        <div style={{ flex: ".07", display: "flex", justifyContent: "center" }}>
          <span
            style={{
              float: "left",
              fontSize: ".8em",
              fontWeight: "bolder",
              marginTop: "1vh",
            }}
          >
            {" "}
            results found: {receivedTransactionsArray?.length}{" "}
          </span>

          <Pagination
            className="primaryTextColor"
            sx={{ color: "white" }}
            count={getTotalPages()}
            color="primary"
            page={currentPage}
            onChange={handlePageChange}
          />
        </div>
      </Card>
    </div>
  );
}
export default TransactionsReport;
