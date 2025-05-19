import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";
import { toast } from "react-toastify";
// 🔧 برای شروع درخواست (loading state)
const setLoading = (state) => {
  state.loading = true;
  state.error = null;
};

// ❌ برای خطا خوردن درخواست
const setError = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

const token = localStorage.getItem("accessToken");
if (!token) {
  toast.error("خطا در احراز هویت. لطفا دوباره وارد شوید.");
  }


// اکشن برای دریافت همه سفارشات
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (token, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/Technician/service-requests?status=active` , {
        headers: { Authorization: `Bearer ${token}` },
      });
      // toast.success("لیست سفارشات با موفقیت دریافت شد.");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.Message || "خطا در دریافت سفارشات");
      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);
export const fetchOrdersCompleted = createAsyncThunk(
  "orders/fetchOrdersCompleted",
  async (token, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/Technician/service-requests?status=completed` , {
        headers: { Authorization: `Bearer ${token}` },
      });
      // toast.success("لیست سفارشات با موفقیت دریافت شد.");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.Message || "خطا در دریافت سفارشات");
      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);

// اکشن برای دریافت جزئیات یک سفارش
export const fetchOrderDetail = createAsyncThunk(
  "orders/fetchOrderDetail",
  async ({ token, orderId }, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/technician/ServiceRequest/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // toast.success("جزئیات سفارش با موفقیت دریافت شد.");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.Message || "خطا در دریافت جزئیات سفارش");
      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);

// اکشن برای تغییر وضعیت سفارش
export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ token, orderId, newStatusId, notes }, { rejectWithValue }) => {
    try {
      const response = await Api.put(
        `${API_BASE_URL}/technician/ServiceRequest/${orderId}/status`,
        { NewStatusId: newStatusId, Notes: notes },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("وضعیت سفارش با موفقیت تغییر کرد.");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.Message || "خطا در تغییر وضعیت سفارش");
      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);

// اکشن برای ثبت نصب آیتم
export const updateInstallation = createAsyncThunk(
  "orders/updateInstallation",
  async ({ token, requestId, itemId, installationData }, { rejectWithValue }) => {
    try {
      const response = await Api.put(
        `${API_BASE_URL}/technician/ServiceRequest/${requestId}/item/${itemId}/installation`,
        installationData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("اطلاعات نصب با موفقیت ثبت شد.");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.Message || "خطا در ثبت اطلاعات نصب");
      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);

// اکشن برای گرفتن بهترین سفارشات مطابق با موقعیت جغرافیایی
export const fetchBestMatches = createAsyncThunk(
  "orders/fetchBestMatches",
  async ({ token, latitude, longitude }, { rejectWithValue }) => {
    console.log("📡 ارسال به API با مختصات:", latitude, longitude);
    try {
      const response = await Api.post(
        `${API_BASE_URL}/technician/JobMatching/find-best-matches`,
        {
          Latitude: latitude,
          Longitude: longitude,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("سفارشات نزدیک با موفقیت دریافت شدند.");
      return response.data;
    } catch (error) {
      console.error("⛔ خطا در API:", error);

      const message = error?.response?.data?.Message || "خطا در دریافت سفارشات نزدیک";

      if (error?.response?.status === 404) {
        toast.info("❗ سفارشی در نزدیکی شما یافت نشد.");
      } else {
        toast.error(message);
      }
      

      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);



// اکشن برای قبول کردن یک سفارش خاص
export const acceptJob = createAsyncThunk(
  "orders/acceptJob",
  async ({ token, serviceRequestId }, { rejectWithValue }) => {
    try {
      const response = await Api.post(
        `${API_BASE_URL}/technician/JobMatching/accept-job/${serviceRequestId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("سفارش با موفقیت پذیرفته شد.");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.Message || "خطا در پذیرش سفارش");
      return rejectWithValue(error.response?.data || error.Message);
    }
  }
);



const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    selectedOrder: null,
    loading: false,
    error: null,
  },
  reducers: {
    setOrders: (state, action) => {
      state.orders = action.payload;
    },
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, setLoading)
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.loading = false;
      })
      .addCase(fetchOrders.rejected, setError)

      .addCase(fetchOrdersCompleted.pending, setLoading)
      .addCase(fetchOrdersCompleted.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.loading = false;
      })
      .addCase(fetchOrdersCompleted.rejected, setError)
  
      .addCase(fetchOrderDetail.pending, setLoading)
      .addCase(fetchOrderDetail.fulfilled, (state, action) => {
        state.selectedOrder = action.payload;
        state.loading = false;
      })
      .addCase(fetchOrderDetail.rejected, setError)
  
      .addCase(updateOrderStatus.pending, setLoading)
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const updatedOrders = state.orders.map((order) =>
          order.Id === action.payload.Id ? action.payload : order
        );
        state.orders = updatedOrders;
        state.loading = false;
      })
      .addCase(updateOrderStatus.rejected, setError)
  
      .addCase(updateInstallation.pending, setLoading)
      .addCase(updateInstallation.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateInstallation.rejected, setError)
  
      .addCase(fetchBestMatches.pending, setLoading)
      .addCase(fetchBestMatches.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.loading = false;
      })
      .addCase(fetchBestMatches.rejected, setError)
  
      .addCase(acceptJob.pending, setLoading)
      .addCase(acceptJob.fulfilled, (state, action) => {
        const updatedOrders = state.orders.map((order) =>
          order.Id === action.payload.Id ? action.payload : order
        );
        state.orders = updatedOrders;
        state.loading = false;
      })
      .addCase(acceptJob.rejected, setError);
  }
  
});

export const { setOrders, clearSelectedOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
