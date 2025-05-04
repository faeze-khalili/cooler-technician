// src/features/delivery/deliverySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from '../../services/Api';
import Api from '../../services/Api';

// توکن از localStorage یا از هر context دیگه‌ای گرفته میشه
const getAuthHeader = () => {
  const token = localStorage.getItem("accessToken");
  return { Authorization: `Bearer ${token}` };
};

// 🔄 Thunks
export const fetchCourierProfile = createAsyncThunk(
  "delivery/fetchCourierProfile",
  async (_, thunkAPI) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/Courier/profile`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "خطا در دریافت پروفایل");
    }
  }
);

// دریافت همه سفارشات
export const fetchAllOrders = createAsyncThunk(
  "delivery/fetchAllOrders",
  async (_, thunkAPI) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/courier/Route/orders`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "خطا در دریافت سفارشات");
    }
  }
);

// دریافت جزئیات یک سفارش خاص
export const fetchOrderById = createAsyncThunk(
  "delivery/fetchOrderById",
  async (id, thunkAPI) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/courier/Route/orders/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "خطا در دریافت جزئیات سفارش");
    }
  }
);

// تغییر وضعیت یک سفارش
export const updateOrderStatus = createAsyncThunk(
  "delivery/updateOrderStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      await Api.put(
        `${API_BASE_URL}/courier/Route/orders/${id}/status`,
        { status },
        { headers: getAuthHeader() }
      );
      return { id, status };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "خطا در بروزرسانی وضعیت سفارش");
    }
  }
);

// بهینه‌سازی مسیر
export const optimizeRoute = createAsyncThunk(
  "delivery/optimizeRoute",
  async (_, thunkAPI) => {
    try {
      const response = await Api.post(`${API_BASE_URL}/courier/Route/optimize`, {}, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "خطا در بهینه‌سازی مسیر");
    }
  }
);


// 📦 Slice
const deliverySlice = createSlice({
  name: "delivery",
  initialState: {
    profile: null,
    orders: [],
    selectedOrder: null,
    status: {
      profile: "idle",
      orders: "idle",
      selectedOrder: "idle",
      optimize: "idle",
    },
    error: {
      profile: null,
      orders: null,
      selectedOrder: null,
      optimize: null,
    },
  },
  
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourierProfile.pending, (state) => {
        state.status.profile = "loading";
        state.error.profile = null;
      })
      .addCase(fetchCourierProfile.fulfilled, (state, action) => {
        state.status.profile = "succeeded";
        state.profile = action.payload;
      })
      .addCase(fetchCourierProfile.rejected, (state, action) => {
        state.status.profile = "failed";
        state.error.profile = action.payload;
      })
      .addCase(fetchAllOrders.pending, (state) => {
        state.status.orders = "loading";
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.status.orders = "succeeded";
        state.orders = action.payload;
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.status.orders = "failed";
        state.error.orders = action.payload;
      })
  
      .addCase(fetchOrderById.pending, (state) => {
        state.status.selectedOrder = "loading";
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.status.selectedOrder = "succeeded";
        state.selectedOrder = action.payload;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.status.selectedOrder = "failed";
        state.error.selectedOrder = action.payload;
      })
  
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        const index = state.orders.findIndex((o) => o.id === id);
        if (index !== -1) state.orders[index].status = status;
      })
  
      .addCase(optimizeRoute.pending, (state) => {
        state.status.optimize = "loading";
      })
      .addCase(optimizeRoute.fulfilled, (state, action) => {
        state.status.optimize = "succeeded";
        state.orders = action.payload;
      })
      .addCase(optimizeRoute.rejected, (state, action) => {
        state.status.optimize = "failed";
        state.error.optimize = action.payload;
      })
  },
});

export default deliverySlice.reducer;
