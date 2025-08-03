import { Card, CircularProgress, Divider, Pagination } from "@mui/material";
import React, { useEffect, useState } from "react";
import WireTransferTable from "../Components/Tables/WireTransferTables";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../Firebase/Firebase";
import { useSelector } from "react-redux";
import { selectAppResources } from "../../statemanager/slices/DatabaseSlice";

const AdminWireTransfer = () => {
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
        const queryConnections = query(
          connectionsRef,
          where("Type", "==", "Wire Transfer")
        );
        // Get the documents from Firestore
        const snapshot = await getDocs(queryConnections);

        // Map through the snapshot docs to extract specific fields
        const queryConnectionsSnap = snapshot.docs.map((doc) => {
          return doc.data();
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

  const [UsersPerPage, setUsersPerPage] = useState(3);

  const [currentPage, setCurrentPage] = useState(1);
  const [receivedWireTransferArray, setReceivedWireTransferArray] = useState(
    []
  );

  const getTotalPages = () =>
    Math.ceil(receivedWireTransferArray?.length / UsersPerPage);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const getWireTransfersPerPage = () => {
    const startIndex = (currentPage - 1) * UsersPerPage;
    const endIndex = startIndex + UsersPerPage;
    return receivedWireTransferArray?.slice(startIndex, endIndex);
  };

  useEffect(() => {
    setReceivedWireTransferArray(TransactionsArray);
  }, [TransactionsArray]);

  const {
    // status,
    data: AllUsersArray,
    // error,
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
    refetchOnMount: true,
  });

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "86vh",
          display: "flex",
          // justifyContent: "center",
          flexDirection: "column",
          padding: "2vh 2vw",
        }}
      >
        <div style={{ flex: ".1" }}>
          <div style={{ fontWeight: "bolder" }}>Wire Transfers</div>
        </div>
        <Divider />
        <div style={{ flex: ".1" }}>
          <div>Search areaY</div>
        </div>

        <div
          style={{
            flex: ".7",
            display: "flex",
            justifyContent: "center",
            overflowY: "auto",
          }}
        >
          {isTransactionsFetching ? (
            <CircularProgress style={{ placeSelf: "center" }} />
          ) : TransactionsArray?.length === 0 ? (
            <div style={{ textAlign: "center" }}> No transaction found </div>
          ) : (
            <WireTransferTable
              tableInputStyle={{ maxHeight: "50vh" }}
              bodyArray={getWireTransfersPerPage()}
              allusers={AllUsersArray}
            />
          )}
        </div>

        <div
          style={{
            flex: ".1",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              float: "left",
              fontSize: ".8em",
              fontWeight: "bolder",
              marginTop: "1vh",
            }}
          >
            {" "}
            results found: {TransactionsArray?.length}{" "}
          </span>
          <div>
            <Pagination
              className="primaryTextColor"
              sx={{
                color: "white",
                // marginTop: "2vh",
              }}
              count={getTotalPages()}
              color="primary"
              page={currentPage}
              onChange={handlePageChange}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminWireTransfer;
