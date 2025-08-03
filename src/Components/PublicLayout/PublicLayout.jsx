import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const PublicLayout = () => (
  <>
    <Header />
    <Outlet />
  </>
);

export default PublicLayout;
