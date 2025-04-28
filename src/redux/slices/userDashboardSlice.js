// src/redux/slices/userDashboardSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api, { API_BASE_URL } from "../../services/Api";

// 🚀 گرفتن لیست سفارشات
export const fetchOrders = createAsyncThunk(
  "userDashboard/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await Api.get(`${API_BASE_URL}/ServiceRequest`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (err) {
      console.error("❌ خطا در گرفتن سفارشات:", err);
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 🚀 گرفتن جزئیات یک سفارش خاص
export const fetchOrderDetails = createAsyncThunk(
  "userDashboard/fetchOrderDetails",
  async (orderId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await Api.get(`${API_BASE_URL}/ServiceRequest/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (err) {
      console.error("❌ خطا در گرفتن جزئیات سفارش:", err);
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 🧠 اسلایس اصلی
const userDashboardSlice = createSlice({
  name: "userDashboard",
  initialState: {
    orders: [],
    orderDetails: null,
    loadingOrders: false,
    loadingOrderDetails: false,
    errorOrders: null,
    errorOrderDetails: null,
  },
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
      state.errorOrderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 📦 fetchOrders
      .addCase(fetchOrders.pending, (state) => {
        state.loadingOrders = true;
        state.errorOrders = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loadingOrders = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loadingOrders = false;
        state.errorOrders = action.payload;
      })
      
      // 📦 fetchOrderDetails
      .addCase(fetchOrderDetails.pending, (state) => {
        state.loadingOrderDetails = true;
        state.errorOrderDetails = null;
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.loadingOrderDetails = false;
        state.orderDetails = action.payload;
      })
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.loadingOrderDetails = false;
        state.errorOrderDetails = action.payload;
      });
  },
});

export const { resetOrderDetails } = userDashboardSlice.actions;
export default userDashboardSlice.reducer;
