import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { TextField } from "@mui/material";
import { auth } from "../../Firebase/Firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import Swal from "sweetalert2";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  border: "0px solid #000",
  boxShadow: 24,
  p: 4,
  height: "50vh", // Adjust height for responsiveness
  borderTopLeftRadius: "10px",
  borderBottomLeftRadius: "10px",
  borderTopRightRadius: "10px",
  borderBottomRightRadius: "10px",
  width: "80%", // Default width is 80% of the screen width
  maxWidth: "600px", // Maximum width for larger screens
  minWidth: "300px", // Minimum width for smaller screens
};

export default function ForgotPasswordModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [email, setEmail] = React.useState("");

  // Function to send a password reset email
  function handleSubmit() {
    if (email) {
      sendPasswordResetEmail(auth, email)
        .then(() => {
          Swal.fire({
            icon: "success",
            title: "Password reset email sent!",
            text: `Please check your inbox at ${email} to change your password `,
            customClass: {
              container: "custom-swal-container",
            },
          });

          setEmail("");
        })
        .catch((error) => {
          if (error.code == "auth/user-not-found") {
            Swal.fire({
              icon: "error",
              title: "Invalid Email",
              text: "User not found in database",
              customClass: {
                container: "custom-swal-container",
              },
            });

            return;
          }

          Swal.fire({
            icon: "error",
            title: "Error sending email",
            customClass: {
              container: "custom-swal-container",
            },
          });
        });
    }
  }

  return (
    <div>
      <Button onClick={handleOpen} sx={{ fontSize: 12 }}>
        Forgot Password?
      </Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography
              id="transition-modal-title"
              variant="h6"
              component="h5"
              sx={{ fontSize: 19, fontWeight: "600" }}
            >
              Forgot Password?
            </Typography>

            <div>
              <Typography
                variant="h6"
                sx={{ marginBottom: "3vh", fontWeight: "400" }}
              >
                Email address (required)
              </Typography>
              <TextField
                id="email-address"
                label="Email Address"
                variant="outlined"
                type="email"
                required
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{ marginBottom: "2vh" }}
              />
              <Typography variant="body2" sx={{ marginBottom: "2vh" }}>
                We'll send you an email with further instructions to reset your
                password.
              </Typography>
              <Button
                variant="contained"
                type="submit"
                sx={{
                  height: 40,
                  width: "100%",
                  marginTop: "3vh",
                  float: "right",
                  textAlign: "center",
                }}
                onClick={() => {
                  // handleSubmit();
                }}
              >
                Submit
              </Button>
            </div>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
