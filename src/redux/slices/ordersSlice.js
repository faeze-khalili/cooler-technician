import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../services/Api";

// اکشن برای دریافت سفارشات از سرور
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (token, { rejectWithValue }) => {
    try {
      const response = await Api.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data; // بازگشت داده‌ها از بک‌اند
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message); // مدیریت خطا
    }
  }
);

// اکشن برای تغییر وضعیت سفارش
export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ token, orderId, newStatus }, { rejectWithValue }) => {
    try {
      const response = await Api.put(
        `/orders/${orderId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data; // بازگشت داده‌های تغییر وضعیت
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message); // مدیریت خطا
    }
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [], // آرایه‌ای از سفارشات
    loading: false, // وضعیت بارگذاری
    error: null, // خطاها
  },
  reducers: {
    setOrders: (state, action) => {
      state.orders = action.payload; // برای ذخیره سفارشات در استیت
    },
  },
  extraReducers: (builder) => {
    builder
      // برای اکشن دریافت سفارشات
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.loading = false;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // برای اکشن تغییر وضعیت سفارش
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const updatedOrders = state.orders.map((order) =>
          order.id === action.payload.id ? action.payload : order
        );
        state.orders = updatedOrders;
        state.loading = false;
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setOrders } = ordersSlice.actions;

export default ordersSlice.reducer;
