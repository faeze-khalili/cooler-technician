import { createSlice } from "@reduxjs/toolkit";
import {
  fetchTodayOrders,
  fetchPastOrders,
  fetchFutureOrders,
  getOrderById,
  deliverRequest,
  optimizeRoute,
  markCustomerNotPresent,
} from "./courierThunks";

const initialState = {
  today: [],
  past: [],
  future: [],
  current: null,
  totalCount: 0,
  loadingStates: {
    todayOrders: "idle",
    pastOrders: "idle",
    futureOrders: "idle",
    optimize: "idle",
    deliver: "idle",
    current: "idle",
    notDelivered: "idle",
  },
  error: null,
};

const courierSlice = createSlice({
  name: "courier",
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.current = null;
      state.loadingStates.current = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      // 📦 سفارشات امروز
      .addCase(fetchTodayOrders.pending, (state) => {
        state.loadingStates.todayOrders = "pending";
      })
      .addCase(fetchTodayOrders.fulfilled, (state, action) => {
        state.today = action.payload.items || action.payload; // اگر API فقط آرایه می‌فرسته
        state.totalCount = action.payload.totalCount || 0;
        state.loadingStates.todayOrders = "succeeded";
      })
      .addCase(fetchTodayOrders.rejected, (state, action) => {
        state.loadingStates.todayOrders = "failed";
        state.error = action.payload || "خطا در دریافت سفارشات امروز";
      })

      // 🕒 سفارشات گذشته
      .addCase(fetchPastOrders.pending, (state) => {
        state.loadingStates.pastOrders = "pending";
      })
      .addCase(fetchPastOrders.fulfilled, (state, action) => {
        state.past = action.payload.items;
        state.totalCount = action.payload.totalCount;
        state.loadingStates.pastOrders = "succeeded";
      })

      .addCase(fetchPastOrders.rejected, (state, action) => {
        state.loadingStates.pastOrders = "failed";
        state.error = action.payload || "خطا در دریافت سفارشات گذشته";
      })

      // 🕔 سفارشات آینده
      .addCase(fetchFutureOrders.pending, (state) => {
        state.loadingStates.futureOrders = "pending";
      })
      .addCase(fetchFutureOrders.fulfilled, (state, action) => {
        state.future = action.payload.items || action.payload;
        state.totalCount = action.payload.totalCount || 0;
        state.loadingStates.futureOrders = "succeeded";
      })
      .addCase(fetchFutureOrders.rejected, (state, action) => {
        state.loadingStates.futureOrders = "failed";
        state.error = action.payload || "خطا در دریافت سفارشات آینده";
      })

      // 🚚 سفارش جاری (نمایش یک سفارش خاص)
      .addCase(getOrderById.pending, (state) => {
        state.loadingStates.current = "pending";
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.current = action.payload;
        state.loadingStates.current = "succeeded";
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.loadingStates.current = "failed";
        state.error = action.payload || "خطا در دریافت سفارش فعلی";
      })

      // ✅ تحویل سفارش
      .addCase(deliverRequest.pending, (state) => {
        state.loadingStates.deliver = "pending";
      })
      .addCase(deliverRequest.fulfilled, (state) => {
        state.current = null;
        state.loadingStates.deliver = "succeeded";
      })
      .addCase(deliverRequest.rejected, (state, action) => {
        state.loadingStates.deliver = "failed";
        state.error = action.payload || "خطا در تحویل سفارش";
      })

      // 🧭 بهینه‌سازی مسیر
      .addCase(optimizeRoute.pending, (state) => {
        state.loadingStates.optimize = "pending";
      })
      .addCase(optimizeRoute.fulfilled, (state, action) => {
        state.loadingStates.optimize = "succeeded";
        state.today = action.payload;
      })

      .addCase(optimizeRoute.rejected, (state, action) => {
        state.loadingStates.optimize = "failed";
        state.error = action.payload;
      })

      .addCase(markCustomerNotPresent.pending, (state) => {
      state.status = "loading";
    })
    .addCase(markCustomerNotPresent.fulfilled, (state, action) => {
      state.status = "succeeded";
      // می‌تونی state رو آپدیت کنی اگر نیاز باشه
    })
    .addCase(markCustomerNotPresent.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload || "خطا در ثبت مشتری ناموجود";
    });
  },
});

export const { clearCurrentOrder } = courierSlice.actions;
export default courierSlice.reducer;
