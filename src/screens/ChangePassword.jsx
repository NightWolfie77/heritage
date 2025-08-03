import { Button, Card, CircularProgress, TextField } from "@mui/material";
import { updatePassword } from "firebase/auth";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { auth } from "../Firebase/Firebase";

const ChangePassword = () => {
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [ConfirmNewPassword, setConfirmNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Regex for Google's password standard
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]{8,}$/;

  /**
   * Handles the password update.
   */
  const handlePasswordUpdate = async () => {
    // Clear previous messages
    setError("");
    setSuccess("");

    if (newPassword != ConfirmNewPassword) {
      Swal.fire({
        icon: "error",
        title: "Passwords don't match",
        customClass: {
          container: "custom-swal-container",
        },
      });

      return;
    }

    // Validate password strength
    if (!passwordRegex.test(newPassword)) {
      Swal.fire({
        icon: "error",
        title:
          "Password must be at least 8 characters long, include uppercase and lowercase letters, a number, and a special character.",
        customClass: {
          container: "custom-swal-container",
        },
      });
      return;
    }

    // Attempt to update the password
    try {
      const user = auth.currentUser;
      setIsFetchingData(true);

      await updatePassword(user, newPassword);

      setIsFetchingData(false);

      Swal.fire({
        icon: "success",
        title: "Password updated successfully",
        customClass: {
          container: "custom-swal-container",
        },
      });
    } catch (err) {
      setIsFetchingData(false);

      if (err.code == "auth/requires-recent-login") {
        Swal.fire({
          icon: "error",
          title: "Failed to update the password.",
          text: "Please relogin to and try again",
          customClass: {
            container: "custom-swal-container",
          },
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to update the password.",
          customClass: {
            container: "custom-swal-container",
          },
        });
      }
    }
  };

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "86vh",
          display: "flex",
          justifyContent: "center",
          paddingTop: "4vh",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            alignItems: "center",
          }}
        >
          <div>
            <div>CHANGE PASSWORD</div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "20%",
            }}
          >
            <div>
              <div>
                New Password <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                value={newPassword}
                type="text"
                onChange={(e) => {
                  setNewPassword(e.target.value);
                }}
                className="w-[52vw] md:w-[25vw]"
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "20%",
            }}
          >
            <div>
              <div>
                Confirm New Password <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                value={ConfirmNewPassword}
                type="text"
                onChange={(e) => {
                  setConfirmNewPassword(e.target.value);
                }}
                className="w-[52vw] md:w-[25vw]"
              />
            </div>
          </div>

          <div>
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: "4vw",
                // background: "red",
              }}
            >
              {isFetchingData ? (
                <>
                  {" "}
                  <CircularProgress />
                </>
              ) : (
                ""
              )}
            </div>
          </div>

          <Button
            disabled={isFetchingData}
            onClick={() => {
              // alert("clicked");
              //   updateProfile();
              handlePasswordUpdate();
            }}
            className="w-[52vw] md:w-[25vw]"
            variant="contained"
          >
            Change Password
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ChangePassword;
