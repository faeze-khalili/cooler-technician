import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from '../../services/Api';
import Api from '../../services/Api';
import { toast } from "react-toastify";

// دریافت لیست همه سفارش‌ها
export const fetchServiceRequests = createAsyncThunk(
  "serviceRequest/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await Api.get(`${API_BASE_URL}/Customer/requests`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (err) {
      toast.error("❌ خطا در دریافت لیست سفارش‌ها");
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// دریافت جزئیات یک سفارش با آیدی
export const fetchServiceRequestById = createAsyncThunk(
    "serviceRequest/fetchById",
    async (id, { rejectWithValue }) => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await Api.get(`${API_BASE_URL}/Customer/request/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        return res.data;
      } catch (err) {
        console.error("❌ ERROR FETCHING ORDER BY ID:", err.response);
        toast.error("خطا در دریافت سفارش");
        return rejectWithValue({
          code: err.response?.status,
          message: err.response?.data?.message || err.message,
        });
      }
    }
  );
  
export const selectOrders = (state) => state.serviceRequest.list;
export const selectCurrentOrder = (state) => state.serviceRequest.detail;
export const selectDashboardLoading = (state) => state.serviceRequest.loading;
export const selectDashboardError = (state) => state.serviceRequest.error;
export const selectServiceRequestById = (state, id) =>
  state.serviceRequest.list.find((order) => order.Id === id);


const initialState = {
  list: [],
  detail: null,
  loading: false,
  error: null,
};

const serviceRequestSlice = createSlice({
  name: "serviceRequest",
  initialState,
  reducers: {
    clearDetail: (state) => {
      state.detail = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all
      .addCase(fetchServiceRequests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchServiceRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get by ID
      .addCase(fetchServiceRequestById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceRequestById.fulfilled, (state, action) => {
        state.loading = false;
        state.detail = action.payload;
      })
      .addCase(fetchServiceRequestById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearDetail } = serviceRequestSlice.actions;
export default serviceRequestSlice.reducer;
