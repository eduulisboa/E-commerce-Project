import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

import App from "./App";
import "./index.css";
import store from "./redux/store";

// One theme for the whole app (each form used to create its own)
const theme = createTheme({
  palette: {
    primary: { main: "#264653" },
    secondary: { main: "#e76f51" },
    background: { default: "#fafafa" },
  },
  shape: { borderRadius: 10 },
});

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

// The GoogleOAuthProvider was removed: Google login was never finished on the
// backend, and without REACT_APP_CLIENT_ID it only printed errors.
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
