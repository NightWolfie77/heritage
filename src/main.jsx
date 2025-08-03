import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import store from "./statemanager/store.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import BackgroundCatalog from "./statemanager/BackgroundCatalog.jsx";
import ScrollToTop from "./utilities/ScrollToTop.jsx";
import { HelmetProvider } from "react-helmet-async";

const queryClient = new QueryClient();
let persistor = persistStore(store);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <BackgroundCatalog>
            <QueryClientProvider client={queryClient}>
              <ReactQueryDevtools
                initialIsOpen={false}
                position="bottom-right"
              />
              <HelmetProvider>
                <App />
              </HelmetProvider>
            </QueryClientProvider>
          </BackgroundCatalog>
        </PersistGate>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);
