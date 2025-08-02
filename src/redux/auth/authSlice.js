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
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

const decodedUser = initUserFromToken();
const setCookie = (name, value, days = 7) => {
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `${name}=${value}; path=/; expires=${expires}; secure; samesite=strict`;
};

const initialState = {
  user: decodedUser,
  name: localStorage.getItem("name") || decodedUser?.fullName || null,
  FullName: decodedUser?.fullName || null,
  loading: false,
  error: null,
  status: "idle",
  guest: !decodedUser || decodedUser?.role === "guest",
  isAuthenticated: !!decodedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.guest = true;
      state.name = "guest";
      state.FullName = null;
      state.loading = false;
      state.error = null;
      state.status = "idle";
      state.role = null;
      state.user = null;

      state.isAuthenticated = false;
      localStorage.removeItem("userInfo");
      localStorage.removeItem("FullName");
      localStorage.removeItem("name");
      localStorage.setItem("guest", "true");
      localStorage.setItem("name", "guest");
      showToastOnce(
        "شما از حساب کاربری خود با موفقیت خارج شدید.",
        "info",
        TOAST_IDS.INFO
      );
      // پاک‌سازی کوکی توکن
      document.cookie = "accessToken=; path=/; max-age=0";
    },
  },
  extraReducers: (builder) => {
    builder
      // Login Technician
      .addCase(loginTechnician.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginTechnician.fulfilled, (state, action) => {
        document.cookie =
          "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

        state.user = action.payload;
        console.log("action.payload", action.payload);
        state.token = action.payload.token;
        state.guest = false;
        state.userId = action.payload.UserId;
        state.isAuthenticated = true;
        state.loading = false;
        state.name = action.payload.name || "technician";
        state.FullName = action.payload.FullName;
        state.status = "succeeded";
        localStorage.setItem("UserId", action.payload.UserId);
        console.log("UserId", action.payload.UserId);
        localStorage.setItem("FullName", action.payload.FullName);
        localStorage.setItem("name", action.payload.name || "technician");
        localStorage.setItem("guest", "false");
        const { token, ...safeUserInfo } = action.payload;
        localStorage.setItem("userInfo", JSON.stringify(safeUserInfo));
        if (action.payload.token) {
          setCookie("accessToken", action.payload.token);
        }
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
        document.cookie =
          "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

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
        const { token, ...safeUserInfo } = action.payload;
        localStorage.setItem("userInfo", JSON.stringify(safeUserInfo));
        localStorage.setItem("guest", "false");
        if (action.payload.token) {
          setCookie("accessToken", action.payload.token);
        }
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
        document.cookie =
          "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

        state.user = action.payload;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.guest = false;
        state.loading = false;
        state.status = "succeeded";
        state.name = action.payload.fullName || "courier";
        localStorage.setItem("name", action.payload.name || "courier");
        localStorage.setItem("FullName", action.payload.fullName);
        const { token, ...safeUserInfo } = action.payload;
        localStorage.setItem("userInfo", JSON.stringify(safeUserInfo));
        localStorage.setItem("guest", "false");
        if (action.payload.token) {
          setCookie("accessToken", action.payload.token);
        }
      })
      .addCase(loginCourier.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed";
        state.error = action.payload;
      })

      // Register Technician
      .addCase(registerTechnician.fulfilled, (state, action) => {
        document.cookie =
          "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

        state.user = action.payload;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.guest = false;
        state.name = action.payload.fullName || "technician";
        localStorage.setItem("name", action.payload.name || "technician");
        state.loading = false;
        localStorage.setItem("guest", "false");
        // localStorage.setItem("userInfo", JSON.stringify(action.payload));

        if (action.payload.token) {
          setCookie("accessToken", action.payload.token);
        }
      })

      // Register Customer
      .addCase(registerCustomer.fulfilled, (state, action) => {
        document.cookie =
          "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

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
        const { token, ...safeUserInfo } = action.payload;
        localStorage.setItem("userInfo", JSON.stringify(safeUserInfo));
        if (action.payload.token) {
          setCookie("accessToken", action.payload.token);
        }
      })

      // Guest Token
      .addCase(getGuestToken.pending, (state) => {
        state.loading = true;
      })
      .addCase(getGuestToken.fulfilled, (state, action) => {
        state.token = action.payload;
        localStorage.setItem("guest", "true");
        state.guest = true;
        state.name = "guest";
        state.loading = false;
        localStorage.setItem("name", "guest");
        state.isAuthenticated = true;
        if (action.payload.token) {
          setCookie("accessToken", action.payload.token);
        }
      })

      .addCase(getGuestToken.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
