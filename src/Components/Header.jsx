import React, { useEffect } from "react";
import NotificationBadge from "./Notification/Notifications";
import LanguageMenu from "./Menu/Language";
import AccountMenu from "./Menu/Account";
import logo from "../assets/Images/heritage-trust-bank-high-resolution-logo-white-transparent.png";
import SmallScreenAdminMenuDrawer from "../AdminFiles/Components/Drawers/SmallScreenAdminMenuDrawer";
import { useLocation, useParams } from "react-router-dom";
import SmallScreenClientMenuDrawer from "./Drawers/SmallScreenClientMenuDrawer";

const Header = () => {
  const { pathname } = useLocation();

  // useEffect(() => {
  //   alert(pathname);
  // }, [pathname]);

  return (
    <div
      style={{
        flex: ".08",
        // background: "#342DAF",

        background: "#1D2643",

        // background: "#3C67F9",
        minHeight: "7vh",
        display: "flex",
      }}
    >
      <div
        style={{
          flex: ".24",
          // background: "green",
          fontSize: "1.4em",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <div className="sm:block md:hidden">
          {pathname?.includes("admin") ? (
            <SmallScreenAdminMenuDrawer />
          ) : (
            <SmallScreenClientMenuDrawer />
          )}
        </div>

        <div className="sm:hidden md:block">
          <img src={logo} style={{ width: "170px" }} />
        </div>
      </div>
      <div style={{ flex: ".56" }}></div>
      <div
        style={{
          flex: ".2",
          display: "flex",
          gap: "1.5vw",
          alignItems: "center",
        }}
      >
        {/* <NotificationBadge /> */}
        <LanguageMenu />
        <AccountMenu />
      </div>
    </div>
  );
};

export default Header;
