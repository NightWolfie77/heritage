import { Card, CircularProgress, Divider, Pagination } from "@mui/material";
import React, { useEffect, useState } from "react";
import WireTransferTable from "../Components/Tables/WireTransferTables";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../Firebase/Firebase";
import UsersTable from "../Components/Tables/UsersTable";

const AdminAllUsers = () => {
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

  const [UsersPerPage, setUsersPerPage] = useState(3);

  const [currentPage, setCurrentPage] = useState(1);
  const [receivedUsersArray, setReceivedUsersArray] = useState([]);

  const getTotalPages = () =>
    Math.ceil(receivedUsersArray?.length / UsersPerPage);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const getAllUsersPerPage = () => {
    const startIndex = (currentPage - 1) * UsersPerPage;
    const endIndex = startIndex + UsersPerPage;
    return receivedUsersArray?.slice(startIndex, endIndex);
  };

  useEffect(() => {
    setReceivedUsersArray(AllUsersArray);
  }, [AllUsersArray]);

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
          <div style={{ fontWeight: "bolder" }}>ALL USERS</div>
        </div>
        <Divider />
        <div style={{ flex: ".1" }}>
          <div>Search area</div>
        </div>

        <div
          style={{
            flex: ".7",
            display: "flex",
            justifyContent: "center",
            overflowY: "auto",
          }}
        >
          {isUsersFetching ? (
            <CircularProgress style={{ placeSelf: "center" }} />
          ) : AllUsersArray?.length === 0 ? (
            <div style={{ textAlign: "center" }}> No User found </div>
          ) : (
            <UsersTable
              tableInputStyle={{ maxHeight: "50vh" }}
              bodyArray={getAllUsersPerPage()}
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
            results found: {AllUsersArray?.length}{" "}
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

export default AdminAllUsers;
