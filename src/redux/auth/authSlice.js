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


const initialState = {
  user: initUserFromToken(),
  loading: false,
  error: null,
  status: "idle",
  guest: localStorage.getItem("guest") === "true",
  isAuthenticated: !!localStorage.getItem("accessToken"),
  role: localStorage.getItem("role") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.guest = true;
      state.role = null;
      state.isAuthenticated = false;

      localStorage.removeItem("accessToken");
      localStorage.removeItem("userInfo");
      localStorage.setItem("guest", "true");
      localStorage.removeItem("role");
      toast.info("شما از حساب کاربری خود با موفقیت خارج شدید.");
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
        state.guest = false;
        state.role = "technician";
        state.isAuthenticated = true;
        state.loading = false;
        localStorage.setItem("guest", "false");
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("role", "technician");
      })
      .addCase(loginTechnician.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);

      })

      // Login Customer
      .addCase(loginCustomer.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginCustomer.fulfilled, (state, action) => {
        state.user = action.payload;
        state.role = "customer";
        state.isAuthenticated = true;
        state.guest = false;
        state.loading = false;
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("role", "customer");
        localStorage.setItem("guest", "false");
      })
      .addCase(loginCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);
      })

      //login Courier
      .addCase(loginCourier.pending, (state) => {
        state.loading = true;
        state.status = "loading"; 
      })
      .addCase(loginCourier.fulfilled, (state, action) => {
        state.user = action.payload;
        state.role = "delivery";
        state.isAuthenticated = true;
        state.guest = false;
        state.loading = false;
        state.status = "succeeded"; 
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("role", "delivery");
        localStorage.setItem("guest", "false");
      })
      .addCase(loginCourier.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed"; 
        state.error = action.payload;
        toast.error(action.payload);
      })
      

      // Register Technician
      .addCase(registerTechnician.fulfilled, (state, action) => {
        state.user = action.payload;
        state.role = "technician";
        state.isAuthenticated = true;
        state.guest = false;
        localStorage.setItem("guest", "false");
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("role", "technician");
      })

      // Register Customer
      .addCase(registerCustomer.fulfilled, (state, action) => {
        state.user = action.payload;
        state.guest = false;
        state.role = "customer";
        state.isAuthenticated = true;
        localStorage.setItem("guest", "false");
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("role", "customer");

      })

      // Guest Token
      .addCase(getGuestToken.fulfilled, (state, action) => {
        localStorage.setItem("accessToken", action.payload);
        localStorage.setItem("guest", "true");
        state.guest = true;
        state.isAuthenticated = true;  
      });





  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
