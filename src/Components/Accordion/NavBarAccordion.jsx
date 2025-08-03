import * as React from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Button } from "@mui/material";
import { NavLink } from "react-router-dom";
import { styled } from "@mui/system";
import { Dashboard } from "@mui/icons-material";

const DetailsBox = styled("div")({
  overflow: "hidden",
  transition: "max-height 0.3s ease",
});

const RotatableIcon = styled(ArrowDropDownIcon)(({ expanded }) => ({
  transition: "transform 0.3s ease",
  transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
  color: "rgba(7, 1, 1, 0.635)",
}));

export default function NavBarAccordion({ label, detailsArray, Icon }) {
  const [expanded, setExpanded] = React.useState(false);

  const handleToggle = () => {
    setExpanded(!expanded);
  };

  return (
    <div>
      <div
        onClick={handleToggle}
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
      >
        <Button
          startIcon={
            Icon && <Icon style={{ width: "1.3vw", color: "black" }} />
          }
          style={{
            textTransform: "none",
            fontSize: ".8em",
            color: "rgba(7, 1, 1, 0.635)",
          }}
        >
          {label}
        </Button>
        <RotatableIcon expanded={expanded} />
      </div>
      <DetailsBox style={{ maxHeight: expanded ? "500px" : "0px" }}>
        {detailsArray?.map((data, index) => (
          <li style={{ listStyle: "none" }} key={index}>
            <NavLink to={data?.path}>
              {({ isActive }) => (
                <Button
                  sx={{
                    textTransform: "none",
                    fontSize: ".75em",
                    color: "rgba(7, 1, 1, 0.635)",
                    background: isActive ? "#e6ebf0" : "",
                  }}
                  className={isActive ? "active" : ""}
                >
                  {data?.Name}
                </Button>
              )}
            </NavLink>
          </li>
        ))}
      </DetailsBox>
    </div>
  );
}
