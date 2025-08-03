import { useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
// import { selectLoginStatus } from "../statemanager/slices/LoginUserDataSlice";
import { useEffect } from "react";
import {
  selectLoginStatus,
  selectLoginUserDetails,
} from "../statemanager/slices/LoginUserSlice";

const AdminPrivateRoutes = () => {
  const navigate = useNavigate();
  let auth = useSelector(selectLoginStatus);
  const location = useLocation();
  const currentPath = location.pathname;
  //  userLoginDetailsObject && !userLoginDetailsObject.AdminStatus

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  useEffect(() => {
    // alert(auth);
    if (!auth) {
      navigate("/login");
    }
  }, [auth, currentPath]);

  return userLoginDetailsObject?.AdminStatus && auth ? <Outlet /> : null;
};

export default AdminPrivateRoutes;
