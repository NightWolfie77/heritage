import { Button, Card, CircularProgress, TextField } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import BasicSelect from "../Components/Selects/BasicSelect";

function ExchangeMoney() {
  const [ExchangeFromCurrency, setExchangeFromCurrency] = useState("USD");
  const [ExchangeToCurrency, setExchangeToCurrency] = useState("USD");
  const [resultObject, setResultObject] = useState({});
  const [amount, setAmount] = useState("0");
  const [isFetchingData, setIsFetchingData] = useState(false);

  const currencyArray = ["USD", "EUR", "GBP", "AUD", "CAD"];

  const fetchConversion = async () => {
    setIsFetchingData(true);
    const options = {
      method: "GET",
      url: "https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert",
      params: {
        from: ExchangeFromCurrency,
        to: ExchangeToCurrency,
        amount: amount,
      },
      headers: {
        "x-rapidapi-key": "ab05e36d7cmsh2e30315d4df830fp15fa40jsn35c4f9206e1a",
        "x-rapidapi-host":
          "currency-conversion-and-exchange-rates.p.rapidapi.com",
      },
    };

    try {
      const response = await axios.request(options);
      console.log(response.data, "retrieved");
      setResultObject(response.data);
      setIsFetchingData(false);

      // alert("retrieved");
      return response.data;
    } catch (error) {
      console.error(error);
      setIsFetchingData(false);
    }
  };
  return (
    <div>
      <Card
        className="w-[100vw] md:w-[100%]"
        style={{
          height: "86vh",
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
            <div>EXCHANGE MONEY</div>
          </div>

          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div>
              <div>
                Exchange From <span style={{ color: "red" }}>*</span>
              </div>
              <BasicSelect
                label=""
                defaultSelect={ExchangeFromCurrency}
                itemsArray={currencyArray}
                selectSize={"small"}
                classWidth={"23vw"}
                onChange={(e) => {
                  setExchangeFromCurrency(e);
                }}
              />
            </div>
            {/* currencyArray */}
            <div>
              <div>
                Exchange To <span style={{ color: "red" }}>*</span>
              </div>

              <BasicSelect
                label=""
                defaultSelect={ExchangeToCurrency}
                itemsArray={currencyArray}
                selectSize={"small"}
                onChange={(e) => {
                  setExchangeToCurrency(e);
                }}
                classWidth={"23vw"}
              />
            </div>
          </div>
          <div className="flex flex-col gap-[30px] md:flex-row  ">
            <div className="ml-[1vw] md:ml-[0vw]">
              <div>
                Amount <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                variant="outlined"
                type="number"
                onChange={(e) => {
                  let amount = e.target.value;
                  setAmount(amount.toString());
                }}
                className="w-[50vw] md:w-[23vw]"
              />
            </div>
            <div className="ml-[1vw] md:ml-[0vw]">
              <div>
                Exchanged Amount <span style={{ color: "red" }}>*</span>
              </div>
              <TextField
                id="outlined"
                // label="Outlined"
                value={resultObject?.result}
                disabled
                variant="outlined"
                className="w-[50vw] md:w-[23vw]"
              />
            </div>
          </div>
          <div>
            <div>Note</div>
            <TextField
              id="outlined-basic"
              // label="Outlined"
              variant="outlined"
              value={
                resultObject?.info?.rate
                  ? `Exchange rate from ${resultObject?.query?.from} to ${resultObject?.query?.to} today (${resultObject?.date}) is ${resultObject?.info?.rate} `
                  : ""
              }
              className="w-[50vw] md:w-[47vw]  "
              disabled
              rows={2}
            />
          </div>
          <div>
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: "4vw",
                // background: "red",
              }}
            >
              {isFetchingData ? (
                <>
                  {" "}
                  <CircularProgress /> <span>
                    {" "}
                    0% exchange fee will apply
                  </span>{" "}
                </>
              ) : (
                <span> 0% exchange fee will apply</span>
              )}
            </div>
          </div>

          <Button
            disabled={isFetchingData}
            onClick={() => {
              // alert("clicked");
              fetchConversion();
            }}
            sx={{ width: "40vw" }}
            variant="contained"
          >
            Exchange Money
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default ExchangeMoney;
