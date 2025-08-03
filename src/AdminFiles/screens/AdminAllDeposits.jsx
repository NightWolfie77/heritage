import {
  Button,
  Card,
  CircularProgress,
  Divider,
  Pagination,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { selectLoginUserDetails } from "../../statemanager/slices/LoginUserSlice";
import { useSelector } from "react-redux";
import { db } from "../../Firebase/Firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import BasicTable from "../../Components/Tables/BasicTable";
import BasicSelect from "../../Components/Selects/BasicSelect";
import AllDepositsTable from "../Components/Tables/AllDepositsTable";

function AdminAllDeposits() {
  const tableTitles = [
    "Id",
    "Date",
    "Deposit Amount",
    "Transaction Currency",
    "Deposit Product",
    "Status",
    "Reference",
  ];

  const [receivedDepositArray, setReceivedDepositArray] = useState([]);
  const [UsersPerPage, setUsersPerPage] = useState(3);

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);
  const {
    status,
    data: DepositsArray,
    error,
    refetch: fetchUserDeposits,
    isFetching: isDepositFetching,
  } = useQuery({
    queryKey: ["fetchUserDeposits"],
    queryFn: async () => {
      try {
        const connectionsRef = collection(db, `users_db/Admin/Transactions`);
        const queryConnections = query(
          connectionsRef,
          where("Type", "==", "Deposit")
        );

        // Get the documents from Firestore
        const snapshot = await getDocs(queryConnections);

        // Map through the snapshot docs to extract specific fields
        const queryConnectionsSnap = snapshot.docs.map((doc) => {
          const {
            userAccountId,
            TransactionId,
            DateCreated,
            DepositAmount,
            CurrencyDepositedIn,
            TransactionStatus,
            TransactionNote,
            // DebitOrCreditStatus
          } = doc.data();

          return {
            userAccountId,
            TransactionId,
            DateCreated,
            DepositAmount,
            CurrencyDepositedIn,
            TransactionStatus,
            TransactionNote,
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
    refetchOnMount: false,
  });

  const [currentPage, setCurrentPage] = useState(1);

  const getTotalPages = () =>
    Math.ceil(receivedDepositArray?.length / UsersPerPage);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const getDepositsPerPage = () => {
    const startIndex = (currentPage - 1) * UsersPerPage;
    const endIndex = startIndex + UsersPerPage;
    return receivedDepositArray?.slice(startIndex, endIndex);
  };

  useEffect(() => {
    setReceivedDepositArray(DepositsArray);
  }, [DepositsArray]);

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "86vh",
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
          <div style={{ fontWeight: "bold", fontSize: 18 }}>All deposit</div>
          <Button variant="contained">Make new deposit</Button>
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

          {isDepositFetching ? (
            <CircularProgress style={{ placeSelf: "center" }} />
          ) : receivedDepositArray?.length === 0 ? (
            <div style={{ textAlign: "center" }}> No deposits found </div>
          ) : (
            <AllDepositsTable
              tableInputStyle={{ maxHeight: "50vh" }}
              headArray={tableTitles}
              bodyArray={getDepositsPerPage()}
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
            results found: {receivedDepositArray?.length}{" "}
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
export default AdminAllDeposits;
