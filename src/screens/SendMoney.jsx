import {
  Button,
  Card,
  CircularProgress,
  Divider,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { v4 } from "uuid";
import { db } from "../Firebase/Firebase";
import {
  collection,
  doc,
  getDocs,
  or,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import Swal from "sweetalert2";
import BasicSelect from "../Components/Selects/BasicSelect";
import moment from "moment/moment";
import { useSelector } from "react-redux";
import { selectLoginUserDetails } from "../statemanager/slices/LoginUserSlice";
import { selectAppResources } from "../statemanager/slices/DatabaseSlice";

function SendMoney() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const userLoginDetailsObject = useSelector(selectLoginUserDetails);

  const [ExchangeFromCurrency, setExchangeFromCurrency] = useState("USD");
  const [amount, setAmount] = useState(0);
  const AppResources = useSelector(selectAppResources);

  // console.log(AppResources, "resourcesa");/

  const [AccountNumberAndEmail, setAccountNumberAndEmail] = useState("");
  const [isSendingMoney, setIsSendingMoney] = useState(false);
  const [note, setNote] = useState("");

  const currencyArray = ["USD", "EUR", "GBP", "AUD", "CAD"];

  // 1 Create a transactio with type send money and all necessary info and status as pending  send balance status
  // 2 . sedn same info to admin for approval
  // 3. If approved change statuses of bot admin and user to to completed
  // 4. Deduct the amount from users balance
  // 5. credit the recepients balance

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const uuid = v4();
      // AccountNumberAndEmail
      // amount

      //

      const UserRef = collection(db, "users_db");
      const q = query(
        UserRef,
        or(
          where("BankId", "==", AccountNumberAndEmail.trim()),
          where("Email", "==", AccountNumberAndEmail.trim())
        )
      );
      const allRetrievedUsers = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        console.log(doc.id, " => ", doc.data());
        allRetrievedUsers.push(doc.data());
      });

      console.log("All Retrieved Users", allRetrievedUsers);

      // dispatch(setAllPolicies(policies));

      if (allRetrievedUsers.length === 0) {
        await Swal.fire({
          icon: "warning",
          title: "Account doesn't exist",
          text: "User not found",
          customClass: {
            container: "custom-swal-container",
          },
        });
      } else {
        // 1 Create a transactio with type send money and all necessary info and status as pending  send balance status
        // 2 . sedn same info to admin for approval

        //

        // TRSANSACTION TO SELF

        if (
          userLoginDetailsObject?.AccountId === allRetrievedUsers[0]?.AccountId
        ) {
          await Swal.fire({
            icon: "error",
            title: "Invalid recepient account",
            text: `Please send money to any bank app user but your self`,
            customClass: {
              container: "custom-swal-container",
            },
          });
        } else {
          if (parseFloat(amount) <= 0) {
            await Swal.fire({
              icon: "warning",
              title: "Invalid amount input",
              text: `Please send amount greater than ${ExchangeFromCurrency} 0`,
              customClass: {
                container: "custom-swal-container",
              },
            });
          } else {
            await Swal.fire({
              icon: "warning",
              title: "An Error Occured",
              text: "Try again in a few minutes",
              customClass: {
                container: "custom-swal-container",
              },
            });

            return;

            setIsSendingMoney(true);

            const dateSent = moment().format("YYYY-MM-DD HH:mm:ss");
            const chargeToPay = amount * 0.15;

            const selfRef = doc(
              db,
              `users_db/${userLoginDetailsObject?.AccountId}/Transactions`,
              uuid
            );

            await setDoc(selfRef, {
              SenderAccountId: userLoginDetailsObject?.AccountId,
              SenderBankAccount: userLoginDetailsObject?.BankId,
              TransactionId: uuid,
              RecepientBankAccount: allRetrievedUsers[0]?.BankId,
              RecepientAccountId: allRetrievedUsers[0]?.AccountId,
              RecepientEmail: allRetrievedUsers[0]?.Email,
              RecepientName: allRetrievedUsers[0]?.Name,
              CurrencyTransferedIn: ExchangeFromCurrency,
              AmountTransfered: parseInt(amount),
              ChargeToBePaid: chargeToPay,
              GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
              Type: "Transfer",
              DebitOrCreditStatus: "Debit",
              DateCreated: dateSent,
              TransactionStatus: "Pending",
              TransactionNote: note,
            });

            // TRSANSACTION TO ACCOUNT HOLDER
            const AdminRef = doc(db, `users_db/Admin/Transactions`, uuid);

            await setDoc(AdminRef, {
              SenderAccountId: userLoginDetailsObject?.AccountId,
              SenderBankAccount: userLoginDetailsObject?.BankId,
              TransactionId: uuid,
              RecepientBankAccount: allRetrievedUsers[0]?.BankId,
              RecepientAccountId: allRetrievedUsers[0]?.AccountId,
              RecepientEmail: allRetrievedUsers[0]?.Email,
              RecepientName: allRetrievedUsers[0]?.Name,
              CurrencyTransferedIn: ExchangeFromCurrency,
              AmountTransfered: parseInt(amount),
              ChargeToBePaid: chargeToPay,
              GrandTotal: parseFloat(chargeToPay) + parseFloat(amount),
              Type: "Transfer",
              DebitOrCreditStatus: "Debit",
              DateCreated: dateSent,
              TransactionStatus: "Pending",
              TransactionNote: note,
            });
            await Swal.fire({
              icon: "success",
              title: "Awaiting security verification",
              text: "Your transaction will be complete in a few minutes",
              customClass: {
                container: "custom-swal-container",
              },
            });

            // setExchangeFromCurrency("USD");
            setAmount("");
            setAccountNumberAndEmail("");
            setNote("");

            setIsSendingMoney(false);
          }
        }
      }
    } catch (error) {
      console.error(error);
      setIsSendingMoney(false);

      await Swal.fire({
        icon: "warning",
        title: "An Error Occured",
        text: "Try again in a few minutes",
        customClass: {
          container: "custom-swal-container",
        },
      });
    }
  };

  return (
    <div>
      <Card
        className="w-[100vw] md:w-[100%]"
        style={{
          height: "85vh",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div>
            <div>SEND MONEY</div>
          </div>
          <div>
            <div>Account Number / Email</div>
            <TextField
              id="outlined"
              value={AccountNumberAndEmail}
              //   label="Outlined"
              variant="outlined"
              // {...register("AccountNumberAndEmail", { required: true })}
              className="w-[65vw] md:w-[50vw]"
              onChange={(e) => {
                let accountNo = e.target.value;
                setAccountNumberAndEmail(accountNo.toString());
              }}
            />
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div>
              <div>Currency</div>
              <BasicSelect
                label=""
                selectedValue={ExchangeFromCurrency}
                defaultSelect={ExchangeFromCurrency}
                itemsArray={currencyArray}
                selectSize={"small"}
                classWidth={"23vw"}
                onChange={(e) => {
                  setExchangeFromCurrency(e);
                }}
              />
            </div>
            <div>
              <div>Amount</div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                value={amount}
                type="number"
                onChange={(e) => {
                  let amount = e.target.value;
                  setAmount(amount);
                }}
                className="w-[65vw] md:w-[25vw]"
              />
            </div>
          </div>
          <div>
            <div>Note</div>
            <TextField
              id="outlined-basic"
              label="Outlined"
              variant="outlined"
              value={note}
              className="w-[65vw] md:w-[50vw]"
              onChange={(e) => {
                setNote(e.target.value);
              }}
            />
          </div>
          <div
            style={{ display: "flex", justifyContent: "center", gap: "2vw" }}
          >
            {" "}
            {isSendingMoney ? <CircularProgress /> : ""}{" "}
            {AppResources?.taxRate * 100}% transaction charge will be applied
          </div>

          <Button
            disabled={isSendingMoney}
            onClick={onSubmit}
            sx={{ width: "40vw" }}
            variant="contained"
          >
            Send Money
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default SendMoney;
