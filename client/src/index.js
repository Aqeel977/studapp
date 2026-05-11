import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// Import the Redux store.
import { store } from "./Store/store";
// Import the Provider component from react-redux.
import { Provider } from "react-redux";
import { persistore } from "./Store/store";
import { PersistGate } from "redux-persist/integration/react";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // Integrate the Redux store into your React application.
  <Provider store={store}>
    <React.StrictMode>
      <PersistGate loading={null} persistor={persistore}>
        <App />
      </PersistGate>
    </React.StrictMode>
  </Provider>
);
