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
import { useNavigate } from "react-router-dom";

function AllFixedDepositReceipts() {
  const tableTitles = [
    "Id",
    "Date Applied",
    "Deposit Amount",
    "Transaction Currency",
    "Status",
    "Deposit note",
  ];

  const [receivedFixedDepositArray, setReceivedLoanArray] = useState([]);
  const [UsersPerPage, setUsersPerPage] = useState(3);

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);
  const {
    status,
    data: FDArray,
    error,
    refetch: fetchUserFixedDeposit,
    isFetching: isFixedDepositFetching,
  } = useQuery({
    queryKey: ["fetchUserFixedDeposit"],
    queryFn: async () => {
      try {
        if (!userLoginDetailsObject?.AccountId || !userLoginDetailsObject) {
          return;
        }

        const connectionsRef = collection(
          db,
          `users_db/${userLoginDetailsObject?.AccountId}/Transactions`
        );
        const queryConnections = query(
          connectionsRef,
          where("Type", "==", "Fixed Deposit")
        );

        // Get the documents from Firestore
        const snapshot = await getDocs(queryConnections);

        // Map through the snapshot docs to extract specific fields
        const queryConnectionsSnap = snapshot.docs.map((doc) => {
          const {
            TransactionId,
            DateCreated,
            AmountDeposited,
            CurrencyTransferedIn,
            TransactionStatus,
            TransactionNote,
          } = doc.data();

          return {
            TransactionId,
            DateCreated,
            AmountDeposited,
            CurrencyTransferedIn,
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
    Math.ceil(receivedFixedDepositArray?.length / UsersPerPage);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const getFixedDepositsPerPage = () => {
    const startIndex = (currentPage - 1) * UsersPerPage;
    const endIndex = startIndex + UsersPerPage;
    return receivedFixedDepositArray?.slice(startIndex, endIndex);
  };

  useEffect(() => {
    setReceivedLoanArray(FDArray);
  }, [FDArray]);

  const navigate = useNavigate();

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
            My Fixed Deposit Receipts
          </div>
          <Button
            variant="contained"
            onClick={() => {
              // navigate("/fixedDepositis/apply");
            }}
          >
            Apply new fixed deposit
          </Button>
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

          {isFixedDepositFetching ? (
            <CircularProgress style={{ placeSelf: "center" }} />
          ) : receivedFixedDepositArray?.length === 0 ? (
            <div style={{ textAlign: "center" }}> No fixed deposits found </div>
          ) : (
            <BasicTable
              tableInputStyle={{ maxHeight: "50vh" }}
              headArray={tableTitles}
              bodyArray={getFixedDepositsPerPage()}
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
            results found: {receivedFixedDepositArray?.length}{" "}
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
export default AllFixedDepositReceipts;
