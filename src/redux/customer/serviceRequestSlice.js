import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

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
      showToastOnce("❌ خطا در دریافت لیست سفارش‌ها", "error", TOAST_IDS.ERROR);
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
      return rejectWithValue({
        code: err.response?.status,
        message: err.response?.data?.message || err.message,
      });
    }
  }
);

export const fetchInvoiceByRequestId = createAsyncThunk(
  "serviceRequest/fetchInvoice",
  async (requestId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await Api.get(
        `${API_BASE_URL}/Customer/request/factor/${requestId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res.data;
    } catch (err) {
      console.error("❌ ERROR FETCHING INVOICE:", err.response);

      const statusCode = err.response?.status;
      let errorMessage = err.message;

      // بررسی اینکه آیا response متنی است (مثل "کد ملی ثبت نشده است")
      if (err.response?.data) {
        if (typeof err.response.data === "string") {
          errorMessage = err.response.data;
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.data.error) {
          errorMessage = err.response.data.error;
        }
      }

      // نمایش پیام خطا
      showToastOnce(`❌ ${errorMessage}`, "error", TOAST_IDS.ERROR);

      return rejectWithValue({
        code: statusCode,
        message: errorMessage,
        fullError: err.response?.data,
      });
    }
  }
);

// اصلاح fetchNationalCode
export const fetchNationalCode = createAsyncThunk(
  "serviceRequest/updateNationalCode",
  async (nationalCode, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await Api.post(
        `${API_BASE_URL}/Customer/update-national-code`,
        {
          NationalCode: nationalCode,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      showToastOnce(`❌ ${errorMessage}`, "error", TOAST_IDS.ERROR);

      return rejectWithValue({
        code: err.response?.status,
        message: errorMessage,
        fullError: err.response?.data,
      });
    }
  }
);

export const rescheduleServiceRequest = createAsyncThunk(
  "serviceRequest/reschedule",
  async ({ id, newDeliveryTimeSlotId }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await Api.post(
        `${API_BASE_URL}/Customer/request/${id}/reschedule`,
        { NewDeliveryTimeSlotId: newDeliveryTimeSlotId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("✅ زمان تحویل با موفقیت تغییر کرد");
      return res.data;
    } catch (err) {
      let errorMessage = err.message;

      // 👇 استخراج متن خام از response
      if (err.response?.data) {
        if (typeof err.response.data === "string") {
          errorMessage = err.response.data;
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.data.error) {
          errorMessage = err.response.data.error;
        }
      }

      //showToastOnce(`${errorMessage}`, "error", TOAST_IDS.ERROR);

      return rejectWithValue({
        code: err.response?.status,
        message: errorMessage,
        fullError: err.response?.data,
      });
    }
  }
);


export const selectOrders = (state) => state.serviceRequest.list;
export const selectCurrentOrder = (state) => state.serviceRequest.detail;
export const selectDashboardLoading = (state) => state.serviceRequest.loading;
export const selectDashboardError = (state) => state.serviceRequest.error;
export const selectInvoice = (state) => state.serviceRequest.invoice;
export const selectInvoiceError = (state) => state.serviceRequest.invoiceError;
export const selectServiceRequestById = (state, id) =>
  state.serviceRequest.list.find((order) => order.Id === id);

const initialState = {
  list: [],
  invoice: null,
  detail: null,
  loading: false,
  error: null,
  invoiceError: null,
  nationalCodeLoading: false,
  nationalCodeError: null,
  rescheduleLoading: false,
  rescheduleError: null,
};

const serviceRequestSlice = createSlice({
  name: "serviceRequest",
  initialState,
  reducers: {
    clearInvoice: (state) => {
      state.invoice = null;
      state.invoiceError = null;
    },
    clearDetail: (state) => {
      state.detail = null;
      state.error = null;
    },
    clearNationalCodeError: (state) => {
      state.nationalCodeError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all service requests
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
      })

      // Fetch invoice
      .addCase(fetchInvoiceByRequestId.pending, (state) => {
        state.loading = true;
        state.invoiceError = null;
      })
      .addCase(fetchInvoiceByRequestId.fulfilled, (state, action) => {
        state.loading = false;
        state.invoice = action.payload;
      })
      .addCase(fetchInvoiceByRequestId.rejected, (state, action) => {
        state.loading = false;
        state.invoiceError = action.payload; // خطای فاکتور جداگانه ذخیره میشه
      })

      // Update national code
      .addCase(fetchNationalCode.pending, (state) => {
        state.nationalCodeLoading = true;
        state.nationalCodeError = null;
      })
      .addCase(fetchNationalCode.fulfilled, (state, action) => {
        state.nationalCodeLoading = false;
        // می‌تونی اینجا state رو بروز رسانی کنی
      })
      .addCase(fetchNationalCode.rejected, (state, action) => {
        state.nationalCodeLoading = false;
        state.nationalCodeError = action.payload;
      })
      // Reschedule request
      .addCase(rescheduleServiceRequest.pending, (state) => {
        state.rescheduleLoading = true;
        state.rescheduleError = null;
      })
      .addCase(rescheduleServiceRequest.fulfilled, (state, action) => {
        state.rescheduleLoading = false;
        // در صورت نیاز می‌تونی detail یا لیست رو هم آپدیت کنی
      })
      .addCase(rescheduleServiceRequest.rejected, (state, action) => {
        state.rescheduleLoading = false;
        state.rescheduleError = action.payload;
      });
  },
});

export const { clearDetail, clearInvoice, clearNationalCodeError } =
  serviceRequestSlice.actions;
export default serviceRequestSlice.reducer;
