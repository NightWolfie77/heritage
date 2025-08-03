import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./screens/Home";
import Admin from "./screens/Admin";
import TestMrz from "./screens/TestMrz";
import Dashboard from "./screens/Dashboard";
import SendMoney from "./screens/SendMoney";
import ExchangeMoney from "./screens/ExchangeMoney";
import WireTransfer from "./screens/WireTransfer";
import Widthdraw from "./screens/Widthdraw";
import PaymentRequest from "./screens/PaymentRequest";
import AutomaticDeposite from "./screens/AutomaticDeposite";
import RedeemGiftCard from "./screens/RedeemGiftCard";
import ApplyNewLoan from "./screens/ApplyNewLoan";
import MyLoans from "./screens/MyLoans";
import LoanCalculator from "./screens/LoanCalculator";
import FdrPackages from "./screens/FdrPackages";
import AllDSP from "./screens/AllDSP";
import DueDSP from "./screens/DueDSP";
import DspPackages from "./screens/DspPackages";
import ActiveTickets from "./screens/ActiveTickets";
import PendingTicket from "./screens/PendingTicket";
import ClosedTicket from "./screens/ClosedTicket";
import Login from "./screens/Login";
import SignUp from "./screens/SignUp";
import LandingPage from "./screens/LandingPage";
import PrivateRoutes from "./utilities/PrivateRoutes";
import ApplyFixedDeposit from "./screens/ApplyFixedDeposit";
import TransactionsReport from "./screens/TransactionsReport";
import ManualDeposit from "./screens/ManualDeposit";
import AllFixedDepositReceipts from "./screens/AllFixedDepositReceipts";
import AdminPrivateRoutes from "./utilities/AdminPrivateRoutes";
import AdminHome from "./AdminFiles/screens/AdminHome";
import AdminDashboard from "./AdminFiles/screens/AdminDashboard";
import AdminAllUsers from "./AdminFiles/screens/AdminAllUsers";
import AdminWireTransfer from "./AdminFiles/screens/AdminWireTransfer";
import AdminInternalTransfer from "./AdminFiles/screens/AdminInternalTransfer";
import AdminManagment from "./AdminFiles/screens/AdminManagment";
import AdminTransactionsReport from "./AdminFiles/screens/AdminTransactionsReport";
import { AdminAllSupportTickets } from "./AdminFiles/screens/AdminAllSupportTickets";
import AdminApplyNewLoan from "./AdminFiles/screens/AdminApplyNewLoan";
import AdminAllLoans from "./AdminFiles/screens/AdminAllLoans";
import AdminNewWireTransfer from "./AdminFiles/screens/AdminNewWireTransfer";
import AdminSendMoney from "./AdminFiles/screens/AdminSendMoney";
import { useDispatch, useSelector } from "react-redux";
import {
  selectLoginUserDetails,
  setLoginUserDetails,
} from "./statemanager/slices/LoginUserSlice";
import { useEffect } from "react";
import EditProfile from "./screens/EditProfile";
import { db } from "./Firebase/Firebase";
import { collection, onSnapshot, or, query, where } from "firebase/firestore";
import AdminMakeDeposit from "./AdminFiles/screens/AdminMakeDeposit";
import AdminAllDeposits from "./AdminFiles/screens/AdminAllDeposits";
import AdminAllWithdrawals from "./AdminFiles/screens/AdminAllWithdrawal";
import AdminMakeWithdrawal from "./AdminFiles/screens/AdminMakeWithdrawal";
import { selectAppResources } from "./statemanager/slices/DatabaseSlice";
import PublicLayout from "./Components/PublicLayout/PublicLayout";
import Contact from "./screens/Contact";
import FAQ from "./screens/FAQ";
import Services from "./screens/Services";
import AboutUs from "./screens/AboutUs";
import ChangePassword from "./screens/ChangePassword";

const App = () => {
  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const dispatch = useDispatch();
  // const LoginDetails = useSelector(selectLoginUserDetails);

  useEffect(() => {
    if (
      !userLoginDetailsObject ||
      !userLoginDetailsObject?.BankId ||
      !userLoginDetailsObject?.AccountId
    ) {
      return;
    }

    const UserRef = collection(db, "users_db");
    const q = query(
      UserRef,
      or(
        where("BankId", "==", userLoginDetailsObject?.BankId),
        where("AccountId", "==", userLoginDetailsObject?.AccountId)
      )
    );

    const alldata = onSnapshot(q, (querySnapshot) => {
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push(doc.data());
      });

      if (items.length > 0) {
        dispatch(setLoginUserDetails(items[0]));
      }
    });
    return () => {
      alldata();
    };
  }, []);

  const appResources = useSelector(selectAppResources);
  //

  // console.log(appResources, "rso");

  return (
    <Routes>
      <>
        {appResources?.dashboardVisibility ? (
          <Route element={<PrivateRoutes />}>
            <Route element={<Home />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/sendMoney" element={<SendMoney />} />
              <Route path="/ExchangeMoney" element={<ExchangeMoney />} />
              <Route path="/WireTransfer" element={<WireTransfer />} />
              <Route path="/Widthdraw" element={<Widthdraw />} />
              <Route path="/PaymentRequest" element={<PaymentRequest />} />
              <Route path="/AutomaticDeposit" element={<AutomaticDeposite />} />
              <Route path="/ManualDeposit" element={<ManualDeposit />} />

              <Route path="/RedeemGiftCard" element={<RedeemGiftCard />} />
              {/* <Route path="/ApplyNewLoan" element={<ApplyNewLoan />} /> */}
              <Route path="/MyLoans" element={<MyLoans />} />
              <Route path="/LoanCalculator" element={<LoanCalculator />} />

              {/*  */}
              <Route
                path="/fixedDepositis/apply"
                element={<ApplyFixedDeposit />}
              />
              <Route path="/allFDR" element={<AllFixedDepositReceipts />} />
              <Route path="/fdrPackages" element={<FdrPackages />} />

              {/*  */}
              <Route path="/allDSP" element={<AllDSP />} />
              <Route path="/dueDSP" element={<DueDSP />} />
              <Route path="/dspPackages" element={<DspPackages />} />

              {/*  */}
              <Route path="/activeTickets" element={<ActiveTickets />} />
              <Route path="/pendingTickets" element={<PendingTicket />} />
              <Route path="/closedTicket" element={<ClosedTicket />} />

              <Route
                path="/transactionsReport"
                element={<TransactionsReport />}
              />

              <Route path="/profile/edit" element={<EditProfile />} />
              <Route
                path="/profile/changePassword"
                element={<ChangePassword />}
              />
            </Route>
          </Route>
        ) : (
          ""
        )}
      </>
      <Route element={<AdminPrivateRoutes />}>
        <Route path="/admin" element={<AdminHome />}>
          <Route path="/admin/Dashboard" element={<AdminDashboard />} />
          <Route path="/admin/Users" element={<AdminAllUsers />} />

          <Route path="/admin/WireTransfers" element={<AdminWireTransfer />} />
          <Route
            path="/admin/NewWireTransfer"
            element={<AdminNewWireTransfer />}
          />

          <Route path="/admin/SendMoney" element={<AdminSendMoney />} />
          <Route
            path="/admin/InternalTransfers"
            element={<AdminInternalTransfer />}
          />

          <Route
            path="/admin/AllTickets"
            element={<AdminAllSupportTickets />}
          />

          <Route path="/admin/ApplyNewLoan" element={<AdminApplyNewLoan />} />

          <Route path="/admin/AllLoans" element={<AdminAllLoans />} />
          <Route path="/admin/LoanCalculator" element={<LoanCalculator />} />

          <Route path="/admin/ExchangeMoney" element={<ExchangeMoney />} />
          <Route
            path="/admin/Transactions"
            element={<AdminTransactionsReport />}
          />
          <Route path="/admin/AppManagement" element={<AdminManagment />} />
          <Route path="/admin/Deposit/Create" element={<AdminMakeDeposit />} />
          <Route path="/admin/DepositHistory" element={<AdminAllDeposits />} />

          <Route
            path="/admin/Withdraw/Create"
            element={<AdminMakeWithdrawal />}
          />
          <Route
            path="/admin/WithDrawalHistory"
            element={<AdminAllWithdrawals />}
          />

          <Route path="/admin/profile/edit" element={<EditProfile />} />
          <Route
            path="/admin/profile/changePassword"
            element={<ChangePassword />}
          />
        </Route>
      </Route>

      {/* <Route path="/admin" element={<Admin />} /> */}
      {appResources?.websiteVisibility == true ? (
        <>
          <Route path="/pass" element={<TestMrz />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/" element={<LandingPage />} />

          <Route path="/" element={<PublicLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="services" element={<Services />} />
            <Route path="about-us" element={<AboutUs />} />
          </Route>
        </>
      ) : (
        ""
      )}

      <Route path="/adminonly/login" element={<Login />} />
      <Route path="/adminonly/signup" element={<SignUp />} />
    </Routes>
  );
};

export default App;
