import React, { useEffect } from "react";
import LoanPaymentTable from "../../Components/Tables/LoanPaymentTable";
import RecentTransactionsTable from "../../Components/Tables/RecentTransactionsTable";
import { selectLoginUserDetails } from "../../statemanager/slices/LoginUserSlice";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Firebase/Firebase";
import { CircularProgress } from "@mui/material";
import BasicTable from "../../Components/Tables/BasicTable";
import numeral from "numeral";
import axios from "axios";

// https://www.youtube.com/watch?v=Ml-B-W91gtw

const AdminDashboard = () => {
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
    "Notes",
    "Added File",
  ];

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
        const connectionsRef = collection(db, `users_db/Admin/Transactions`);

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
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });

  const FormattedNumber = (NumberToFormat) => {
    return numeral(NumberToFormat).format("0,0.00");
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        // background: "green",
        display: "flex",
        flexDirection: "column",
        gap: "3vh",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          flex: ".8",
          display: "flex",
          flexDirection: "column",
          gap: "2vh",
        }}
      >
        {/* // Account */}
        <div
          style={{
            flex: ".15",
            background: "white",
            padding: "2vh 0vw 1vh 2vw",
            borderRadius: ".4vw",
            minHeight: "7vh",
          }}
        >
          <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
            Account number
          </div>
          <span style={{ color: "#4571BC" }}>
            {userLoginDetailsObject?.BankId}
          </span>
        </div>

        <div
          style={{
            flex: ".25",
            // background: "red",
            display: "flex",
            gap: "2vw",
            minHeight: "14vh",
          }}
        >
          {/* Usd  */}
          <div
            style={{
              flex: ".33",
              background: "white",
              borderRadius: ".4vw",
              padding: "3vh 0vw 0vh 2vw",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              USD balance
            </div>
            $ {FormattedNumber(userLoginDetailsObject?.USDBalance)}
          </div>
          {/* Eur */}
          <div
            style={{
              flex: ".33",
              background: "white",
              padding: "3vh 0vw 0vh 2vw",
              borderRadius: ".4vw",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              EUR balance
            </div>{" "}
            &#8364; {FormattedNumber(userLoginDetailsObject?.EURBalance)}
          </div>
          {/* GBP */}
          <div
            style={{
              flex: ".33",
              background: "white",
              borderRadius: ".4vw",
              padding: "3vh 0vw 0vh 2vw",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              GBP balance
            </div>{" "}
            &#163; {FormattedNumber(userLoginDetailsObject?.GBPBalance)}
          </div>
        </div>

        {/* /// loans and other items DIsplay section */}
        <div
          style={{
            flex: ".4",
            minHeight: "18vh",

            // background: "red",
            display: "flex",
            gap: "2vw",
          }}
        >
          {/* Active loans */}
          <div
            style={{
              flex: ".25",
              background: "white",
              borderRadius: ".4vw",
              padding: "3vh 0vw 0vh 2vw",

              borderBottom: "2px solid #B2293E",
              fontSize: "1.2em",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              Active loans
            </div>{" "}
            0
          </div>

          {/* Payment request */}
          <div
            style={{
              flex: ".25",
              background: "white",
              borderRadius: ".4vw",
              padding: "3vh 0vw 0vh 2vw",
              borderBottom: "2px solid #3B9BB1",
              fontSize: "1.2em",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              Payment request
            </div>{" "}
            0
          </div>

          {/* Active fixed deposits */}
          <div
            style={{
              flex: ".25",
              background: "white",
              borderRadius: ".4vw",
              padding: "3vh 0vw 0vh 2vw",

              borderBottom: "2px solid #31974D",
              fontSize: "1.2em",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              Active fixed deposits
            </div>{" "}
            0
          </div>

          {/* Active tickets */}
          <div
            style={{
              flex: ".25",
              background: "white",
              borderRadius: ".4vw",
              padding: "3vh 0vw 0vh 2vw",
              borderBottom: "2px solid #3C9CB2",
              fontSize: "1.2em",
            }}
          >
            <div style={{ marginBottom: "1vh", fontWeight: "bolder" }}>
              Active fixed deposits
            </div>{" "}
            0
          </div>
        </div>

        <div
          style={{
            flex: ".4",
            background: "white",
            padding: "0vh 2vw 2vh 2vw",
            borderRadius: ".4vw",
          }}
        >
          <h3 style={{ margin: "2vh 0vw" }}> Recent Transactions </h3>

          {isTransactionsFetching ? (
            <CircularProgress style={{ placeSelf: "center" }} />
          ) : TransactionsArray?.length === 0 ? (
            <div style={{ textAlign: "center" }}> No transaction found </div>
          ) : (
            <BasicTable
              tableInputStyle={{ maxHeight: "50vh" }}
              headArray={tableTitles}
              bodyArray={TransactionsArray}
            />
          )}
        </div>
        {/* <div
          style={{
            flex: ".4",
            background: "white",
            display: "flex",
            flexDirection: "column",
            padding: "0vh 2vw",
            borderRadius: ".4vw",
          }}
        >
          <div style={{ flex: ".2" }}>
            <h3 style={{ margin: "2vh 0vw" }}> Uploading Loan Payment </h3>
          </div>

          <div style={{ flex: ".8", paddingBottom: "2vh" }}>
            <LoanPaymentTable />
          </div>
        </div> */}
      </div>

      {/* // Recent Transactions Table */}
    </div>
  );
};

export default AdminDashboard;
