import { Button, Card, Divider, TextField } from "@mui/material";
import React, { useState } from "react";
import BasicSelect from "../Components/Selects/BasicSelect";
import ViewLoanDetailTableModal from "../Components/Modals/ViewLoanDetailTableModal";
import Swal from "sweetalert2";

// 2 acres 400
// tractor 500
// 300 weed
// spay

function LoanCalculator() {
  const LoanTermInMonthsArray = [6, 9, 12, 18, 24, 30, 36, 42, 48, 54, 60];

  const [selectedLoanTerm, setSelectedLoanTerm] = useState(6);
  const [netSalary, setNetSalary] = useState(0);
  const [loanResult, setLoanResult] = useState(null);

  function calculateBorrowingPower(
    interestRate,
    debtServiceRatio,
    netMonthlySalary,
    loanTermMonths
  ) {
    // Calculate monthly debt service
    const monthlyDebtService = netMonthlySalary * debtServiceRatio;

    // Calculate monthly interest rate
    const monthlyInterestRate = interestRate / 12 / 100;

    // Calculate the borrowing power using the annuity formula for monthly installment calculation
    const borrowingPower =
      monthlyDebtService /
      ((monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, loanTermMonths)) /
        (Math.pow(1 + monthlyInterestRate, loanTermMonths) - 1));

    // Calculate the monthly installment
    const monthlyInstallment =
      (borrowingPower *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, loanTermMonths)) /
      (Math.pow(1 + monthlyInterestRate, loanTermMonths) - 1);

    // Create an array of objects for the monthly breakdown
    let paymentSchedule = [];
    let remainingAmount = borrowingPower;
    for (let month = 1; month <= loanTermMonths; month++) {
      const interestPaid = remainingAmount * monthlyInterestRate;
      const amountPaid = monthlyInstallment - interestPaid;
      remainingAmount -= amountPaid;

      paymentSchedule.push({
        month: month,
        amountPaid: amountPaid.toFixed(2),
        interestPaid: interestPaid.toFixed(2),
        remainingAmount: remainingAmount.toFixed(2),
      });
    }

    setLoanResult({
      statement: `You can borrow up to USD ${borrowingPower.toFixed(2)}
With your stated net income of USD ${netMonthlySalary} a month, and at an interest rate of ${interestRate}% and Debt Service Ratio of ${debtServiceRatio}

With these estimations, you can expect to make payment installments of about USD ${monthlyInstallment.toFixed(
        2
      )} monthly over ${loanTermMonths} months`,
      paymentSchedule: paymentSchedule,
    });

    // Return the result statement and payment schedule
    return {
      statement: `You can borrow up to USD ${borrowingPower.toFixed(2)}
With your stated net income of USD ${netMonthlySalary} a month, and at an interest rate of ${interestRate}% and Debt Service Ratio of ${debtServiceRatio}

With these estimations, you can expect to make payment installments of about USD ${monthlyInstallment.toFixed(
        2
      )} monthly over ${loanTermMonths} months`,
      paymentSchedule: paymentSchedule,
    };
  }

  // Example usage
  const interestRate = 22; // in percent
  const debtServiceRatio = 0.4; // 30% of net monthly salary
  const netMonthlySalary = 3000; // in USD
  const loanTermMonths = 36; // loan term in months

  // const result = calculateBorrowingPower(
  //   interestRate,
  //   debtServiceRatio,
  //   netMonthlySalary,
  //   loanTermMonths
  // );
  // console.log(result.statement);
  // console.table(result.paymentSchedule);

  return (
    <div>
      <Card
        style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ flex: ".1", paddingLeft: 40 }}>
            <div style={{ paddingTop: 40, fontWeight: "bold" }}>
              Calculate your borrowing power
            </div>
          </div>
          <Divider />
          <div style={{ flex: ".9", padding: "5%" }}>
            <div
              style={{
                // display: "flex",
                // flexDirection: "row",
                flexWrap: "wrap",
                gap: 20,
              }}
              className="col md:flex"
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div>
                  <div>
                    Interest rate<span style={{ color: "red" }}>*</span>{" "}
                  </div>
                </div>
                <div>
                  <TextField
                    id="outlined"
                    //   label="Outlined"
                    disabled
                    value={"5.35%"}
                    variant="outlined"
                    classWidth={"w-[45vw] md:w-[15vw]"}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div>
                  <div>
                    Debt Service Ratio <span style={{ color: "red" }}>*</span>
                  </div>
                </div>
                <div>
                  <TextField
                    id="outlined"
                    //   label="Outlined"
                    disabled
                    value={"40%"}
                    variant="outlined"
                    classWidth={"w-[35vw] md:w-[15vw]"}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div>
                  <div>
                    Net monthly salary <span style={{ color: "red" }}>*</span>
                  </div>
                </div>
                <div>
                  <TextField
                    id="outlined"
                    //   label="Outlined"
                    value={netSalary}
                    onChange={(e) => {
                      setNetSalary(e.target.value);
                    }}
                    type="number"
                    variant="outlined"
                    // sx={{ width: "15vw" }}

                    classWidth={"w-[35vw] md:w-[15vw]"}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div>
                  <div>
                    Loan Term (months) <span style={{ color: "red" }}>*</span>
                  </div>
                </div>
                <div>
                  <BasicSelect
                    label=""
                    defaultSelect={selectedLoanTerm}
                    itemsArray={LoanTermInMonthsArray}
                    classWidth={"w-[20vw] md:w-[25vw]"}
                    selectSize={"small"}
                    onChange={(e) => {
                      setSelectedLoanTerm(e);
                    }}
                    inputStyle={{ width: "10vw" }}
                  />
                </div>
              </div>
              <Button
                onClick={async () => {
                  if (netSalary > 100) {
                    calculateBorrowingPower(
                      5.35,
                      0.4,
                      netSalary,
                      selectedLoanTerm
                    );
                  } else {
                    Swal.fire({
                      icon: "warning",
                      title: "Salary should be greater than 100",
                      text: "Please input a larger amount than 100 as net salary",
                      customClass: {
                        container: "custom-swal-container",
                      },
                    });
                  }
                }}
                // className="mt-[4vh] md:mt-[0vw]"
                sx={{ width: "15vw", marginTop: "1vh" }}
                variant="contained"
              >
                calculate
              </Button>
            </div>

            <div style={{ marginTop: "2vh" }}>{loanResult?.statement}</div>
            {/* <div style={{ marginTop: "2vh" }}>{loanResult?.statement}</div> */}

            {loanResult ? (
              <ViewLoanDetailTableModal
                loanBreakdownArray={loanResult?.paymentSchedule}
              />
            ) : (
              ""
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default LoanCalculator;
