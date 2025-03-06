import React from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client"; // ✅ این خط اضافه شد
import App from "./App";
import { AuthProvider } from "./context/AuthContext"; // ✅ اضافه شدن AuthProvider
import "./index.css";
import AOS from "aos";
import "aos/dist/aos.css";


AOS.init({ duration: 1000, once: true }); // مقداردهی قبل از اجرای App

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <BrowserRouter> 
    <AuthProvider> 
      <App />
    </AuthProvider>
  </BrowserRouter>
</React.StrictMode>
);