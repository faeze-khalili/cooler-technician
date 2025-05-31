// src/redux/courier/courierSlice.js
import { createSlice } from "@reduxjs/toolkit";
import {
  fetchTodayOrders,
  fetchPastOrders,
  fetchFutureOrders,
  getOrderById,
  deliverRequest,
  optimizeRoute
} from "./courierThunks";

const initialState = {
  today: [],
  past: [],
  future: [],
  current: null,
  loading: false,
  error: null,
};

const courierSlice = createSlice({
  name: "courier",
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.current = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodayOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodayOrders.fulfilled, (state, action) => {
        state.today = action.payload;
        state.loading = false;
      })
      .addCase(fetchPastOrders.fulfilled, (state, action) => {
        state.past = action.payload;
      })
      .addCase(fetchFutureOrders.fulfilled, (state, action) => {
        state.future = action.payload;
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.current = action.payload;
      })
      .addCase(deliverRequest.fulfilled, (state, action) => {
        state.current = null;
      })
      .addCase(optimizeRoute.fulfilled, (state, action) => {
        state.today = action.payload; // فرض: مسیر بهینه‌شده سفارشات امروز رو باز می‌فرسته
      })
      .addMatcher(
        (action) => action.type.endsWith("rejected"),
        (state, action) => {
          state.error = action.payload || "خطا در درخواست";
          state.loading = false;
        }
      );
  },
});

export const { clearCurrentOrder } = courierSlice.actions;
export default courierSlice.reducer;
