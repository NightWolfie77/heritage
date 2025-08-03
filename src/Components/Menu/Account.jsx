import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import EditIcon from "@mui/icons-material/Edit";
import Divider from "@mui/material/Divider";
import ArchiveIcon from "@mui/icons-material/Archive";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  DoorBackOutlined,
  LockOpenOutlined,
  Person,
  Public,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { Avatar } from "@mui/material";
import {
  selectLoginUserDetails,
  setLoginStatus,
  setLoginUserDetails,
} from "../../statemanager/slices/LoginUserSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color:
      theme.palette.mode === "light"
        ? "rgb(55, 65, 81)"
        : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        ),
      },
    },
  },
}));

export default function AccountMenu() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);
  // const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  return (
    <div>
      {/* <Button
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="contained"
        disableElevation
        onClick={handleClick}
        startIcon={<Public />}
        endIcon={<KeyboardArrowDownIcon />}
        // sx={{ color: "#6A7378" }}
        sx={{ textTransform: "none" }}
        color="primary"
      >
        English
      </Button> */}
      {userLoginDetailsObject?.ProfileImage === "" ? (
        <IconButton onClick={handleClick}>
          <Person sx={{ color: "#6A7378" }} />
        </IconButton>
      ) : (
        <Avatar
          onClick={handleClick}
          src={userLoginDetailsObject?.ProfileImage}
        />
      )}

      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => {
            if (!userLoginDetailsObject?.AdminStatus) {
              navigate("/profile/edit");
            } else {
              navigate("/admin/profile/edit");
            }

            handleClose();
          }}
          disableRipple
        >
          <EditIcon />
          Profile
        </MenuItem>

        <MenuItem
          onClick={() => {
            if (!userLoginDetailsObject?.AdminStatus) {
              navigate("/profile/changePassword");
            } else {
              navigate("/admin/profile/changePassword");
            }

            handleClose();
          }}
          disableRipple
        >
          <LockOpenOutlined />
          Change Password
        </MenuItem>
        <MenuItem
          onClick={() => {
            dispatch(setLoginStatus(false));
            dispatch(setLoginUserDetails({}));

            handleClose();
          }}
          disableRipple
        >
          <DoorBackOutlined />
          LogOut
        </MenuItem>
        {/* <Divider sx={{ my: 0.5 }} />
        <MenuItem onClick={handleClose} disableRipple>
          <ArchiveIcon />
          Archive
        </MenuItem>
        <MenuItem onClick={handleClose} disableRipple>
          <MoreHorizIcon />
          More
        </MenuItem> */}
      </StyledMenu>
    </div>
  );
}
