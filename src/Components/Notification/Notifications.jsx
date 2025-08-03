import * as React from "react";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import { Notifications } from "@mui/icons-material";
import { IconButton } from "@mui/material";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: "0 4px",
  },
}));

export default function NotificationBadge() {
  return (
    <IconButton aria-label="cart">
      <StyledBadge badgeContent={3} color="primary">
        <Notifications
          // className="cardBackground"
          sx={{ color: "#6A7378" }}
        />
      </StyledBadge>
    </IconButton>
  );
}
