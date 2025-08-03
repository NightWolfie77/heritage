import {
  Button,
  Card,
  CircularProgress,
  Divider,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { selectAppResources } from "../../statemanager/slices/DatabaseSlice";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../Firebase/Firebase";
import Swal from "sweetalert2";

const AdminManagment = () => {
  const appResources = useSelector(selectAppResources);
  const [taxRate, setTaxRate] = useState(appResources?.taxRate * 100);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isWebUpdating, setIsWebUpdating] = useState(false);
  const [isDashboardUpdating, setIsDashboardUpdating] = useState(false);

  useEffect(() => {
    setTaxRate(appResources?.taxRate * 100);
  }, [appResources]);

  const updateTaxRate = async () => {
    if (taxRate == 0 || !taxRate || taxRate === "") {
      await Swal.fire({
        icon: "error",
        title: "Error updating tax rate ",
        text: "Please input a number greater than 0",
        customClass: {
          container: "custom-swal-container",
        },
      });
      return;
    }

    try {
      setIsUpdating(true);
      const appResourcesRef = doc(db, `app_resources`, "admin");

      const formattedTaxRate = parseFloat((taxRate / 100).toFixed(3)); // Keep 3 decimal places when dividing by 100

      await updateDoc(appResourcesRef, {
        taxRate: formattedTaxRate,
      });
      await Swal.fire({
        icon: "success",
        title: "Tax rate updated successfully  ",
        customClass: {
          container: "custom-swal-container",
        },
      });

      setIsUpdating(false);
    } catch (error) {
      console.error(error);

      await Swal.fire({
        icon: "error",
        title: "Error updating tax rate ",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });

      setIsUpdating(false);
    }
  };

  const disableWebsiteFrontEnd = async () => {
    try {
      setIsWebUpdating(true);
      const appResourcesRef = doc(db, `app_resources`, "admin");

      await updateDoc(appResourcesRef, {
        websiteVisibility: appResources?.websiteVisibility ? false : true,
      });
      await Swal.fire({
        icon: "success",
        title: `Website frontend ${
          appResources?.websiteVisibility ? "disabled" : "enabled"
        }  successfully  `,
        customClass: {
          container: "custom-swal-container",
        },
      });

      setIsWebUpdating(false);
    } catch (error) {
      console.error(error);

      await Swal.fire({
        icon: "error",
        title: "Error disabling frontend website",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });

      setIsUpdating(false);
    }
  };

  const disableClientDashboard = async () => {
    try {
      setIsDashboardUpdating(true);
      const appResourcesRef = doc(db, `app_resources`, "admin");

      await updateDoc(appResourcesRef, {
        dashboardVisibility: appResources?.dashboardVisibility ? false : true,
      });
      await Swal.fire({
        icon: "success",
        title: `Website client dashboard ${
          appResources?.dashboardVisibility ? "disabled" : "enabled"
        } successfully  `,
        customClass: {
          container: "custom-swal-container",
        },
      });

      setIsDashboardUpdating(false);
    } catch (error) {
      console.error(error);

      await Swal.fire({
        icon: "error",
        title: "Error disabling client dashboard website",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });

      setIsUpdating(false);
    }
  };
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
          <div style={{ fontWeight: "bold", fontSize: 18 }}>App Management</div>
        </div>

        <Divider />
        <div
          style={{
            flex: ".75",
            // background: "yellow",
            display: "flex",
            // flexDirection: "row",
            // justifyContent: "space-between",
            // padding: "10px",
            // alignItems: "center",
            paddingTop: "2vh",
            paddingLeft: "4vw",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6vh",
              // alignItems: "center",
            }}
          >
            <div>
              <div>
                Tax rate <span style={{ color: "red" }}>*</span>
              </div>
              <div style={{ display: "flex", gap: "2vw" }}>
                <div>
                  {" "}
                  <TextField
                    id="outlined"
                    value={taxRate}
                    required
                    // label="Outlined"
                    type="number"
                    variant="outlined"
                    sx={{ width: "15vw" }}
                    onChange={(e) => {
                      setTaxRate(e.target.value);
                    }}
                  />
                </div>

                <div>
                  {" "}
                  <Button
                    style={{
                      height: "5vh",
                      width: "5vw",
                      textTransform: "none",
                    }}
                    variant="contained"
                    onClick={updateTaxRate}
                    disabled={isUpdating}
                    // color="success"
                  >
                    update
                  </Button>
                </div>

                <div>{isUpdating ? <CircularProgress /> : ""}</div>
              </div>
            </div>

            <div>
              <div>
                {appResources?.dashboardVisibility ? "Disable" : "Enable"}{" "}
                client dashboard <span style={{ color: "red" }}>*</span>
              </div>
              <Button
                style={{ height: "5vh", textTransform: "none" }}
                variant="outlined"
                color={appResources?.dashboardVisibility ? "error" : "success"}
                onClick={disableClientDashboard}
              >
                {appResources?.dashboardVisibility ? "Disable" : "Enable"}
              </Button>
              <div>{isDashboardUpdating ? <CircularProgress /> : ""}</div>
            </div>

            <div>
              <div>
                {appResources?.websiteVisibility ? "Disable" : "Enable"} Website
                frontend <span style={{ color: "red" }}>*</span>
              </div>
              <Button
                style={{ height: "5vh", textTransform: "none" }}
                variant="contained"
                color={appResources?.websiteVisibility ? "error" : "success"}
                onClick={disableWebsiteFrontEnd}
              >
                {appResources?.websiteVisibility ? "Disable" : "Enable"}
              </Button>

              <div>{isWebUpdating ? <CircularProgress /> : ""}</div>
            </div>
          </div>
        </div>

        <div
          style={{
            flex: ".15",
            // background: "red",
            display: "flex",
            // flexDirection: "row",
            // justifyContent: "space-between",
            // padding: "10px",
            // alignItems: "center",
          }}
        >
          {" "}
        </div>
      </Card>
    </div>
  );
};

export default AdminManagment;
