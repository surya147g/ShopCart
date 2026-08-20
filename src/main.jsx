import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router"


import 'bootstrap/dist/css/bootstrap.min.css';
import ThemeProvider from "./Pages/ThemeProvider";


ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
  <RouterProvider router={router} />
  </ThemeProvider>
)