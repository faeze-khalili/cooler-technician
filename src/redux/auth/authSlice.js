import { createSlice } from "@reduxjs/toolkit";
import {
  loginTechnician,
  loginCustomer,
  loginCourier,
  registerTechnician,
  registerCustomer,
  getGuestToken,
} from "./authThunks";
import { initUserFromToken } from "../../utils/jwtHelpers";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { Navigate } from "react-router-dom";

const initialState = {
  user: initUserFromToken(),
  token: localStorage.getItem("accessToken") || null,
  name: localStorage.getItem("name") || null,
  loading: false,
  error: null,
  status: "idle",
  guest: localStorage.getItem("guest") === "true",
  isAuthenticated: !!localStorage.getItem("accessToken"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.guest = true;
      state.isAuthenticated = false;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userInfo");
      localStorage.removeItem("FullName");
      localStorage.removeItem("name");
      localStorage.setItem("guest", "true");
      localStorage.setItem("name", "guest");
      state.name = "guest";
      showToastOnce(
        "شما از حساب کاربری خود با موفقیت خارج شدید.",
        "info",
        TOAST_IDS.INFO
      );
    },
  },
  extraReducers: (builder) => {
    builder
      // Login Technician
      .addCase(loginTechnician.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginTechnician.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = action.payload.token;
        state.guest = false;
        state.isAuthenticated = true;
        state.loading = false;
        state.name = action.payload.name || "technician";
        state.status = "succeeded";
        localStorage.setItem("name", action.payload.name || "technician");
        localStorage.setItem("guest", "false");
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("accessToken", action.payload.token);
      })
      .addCase(loginTechnician.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        //toast.error(action.payload);
      })

      // Login Customer
      .addCase(loginCustomer.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginCustomer.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.guest = false;
        state.loading = false;
        state.name = action.payload.name || "customer";
        state.FullName = action.payload.fullName;
        localStorage.setItem("FullName", action.payload.fullName);
        localStorage.setItem("name", action.payload.name || "customer");
        state.status = "succeeded";
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("guest", "false");
      })
      .addCase(loginCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        //toast.error(action.payload);
      })

      //login Courier
      .addCase(loginCourier.pending, (state) => {
        state.loading = true;
        state.status = "loading";
      })
      .addCase(loginCourier.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.guest = false;
        state.loading = false;
        state.status = "succeeded";
        state.name = action.payload.fullName || "courier";
        localStorage.setItem("name", action.payload.name || "courier");
        localStorage.setItem("FullName", action.payload.fullName)
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("guest", "false");
      })
      .addCase(loginCourier.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed";
        state.error = action.payload;
      })

      // Register Technician
      .addCase(registerTechnician.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.guest = false;
        state.name = action.payload.fullName || "technician";
        localStorage.setItem("name", action.payload.name || "technician");
        state.loading = false;
        localStorage.setItem("guest", "false");
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("accessToken", action.payload.token);
      })

      // Register Customer
      .addCase(registerCustomer.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = action.payload.token;
        state.guest = false;
        state.isAuthenticated = true;
        state.loading = false;
        state.name = action.payload.fullName || "customer";
        state.FullName = action.payload.FullName;
        localStorage.setItem("FullName", action.payload.FullName);
        localStorage.setItem("name", action.payload.name || "customer");
        state.status = "succeeded";
        localStorage.setItem("guest", "false");
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("accessToken", action.payload.token);
      })

      // Guest Token
      .addCase(getGuestToken.pending, (state) => {
        state.loading = true;
      })
      .addCase(getGuestToken.fulfilled, (state, action) => {
        state.token = action.payload;
        localStorage.setItem("accessToken", action.payload);
        localStorage.setItem("guest", "true");
        state.guest = true;
        state.name = "guest";
        state.loading = false;
        localStorage.setItem("name", "guest");
        state.isAuthenticated = true;
      })

      .addCase(getGuestToken.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
