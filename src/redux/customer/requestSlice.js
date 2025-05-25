import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api, { API_BASE_URL } from "../../services/Api";

// ارسال درخواست
export const sendRequest = createAsyncThunk(
  "request/send",
  async (formData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await Api.post(
        `${API_BASE_URL}/Customer/request`,
        formatDataBeforeSending(formData),
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const { Message, RequestId, Success, TotalPrice } = response.data;
      if (!Success)
        return rejectWithValue(Message || "مشکلی در ارسال سفارش رخ داده");
      return { RequestId, TotalPrice };
    } catch (err) {
      return rejectWithValue("مشکلی در ارتباط با سرور رخ داده است.");
    }
  }
);

// آغاز پرداخت
export const initiatePayment = createAsyncThunk(
  "request/payment",
  async (RequestIds, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await Api.post(
        `${API_BASE_URL}/Customer/request/initiate-payment`,
        { RequestId: RequestIds[0] },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const { Success, PaymentUrl } = response.data;
      console.log("✅ initiatePayment response:", response.data);

      if (!Success || !PaymentUrl) {
        return rejectWithValue("خطا در پردازش پرداخت");
      }

      return { paymentUrl: PaymentUrl };
    } catch (err) {
      return rejectWithValue("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  }
);


export const verifyPayment = createAsyncThunk(
  "request/verify",
  async ({ requestId, transactionId, isTest = false }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");

      const payload = {
        RequestId: requestId,
        TransactionId: transactionId || "1234", // fallback تستی
      Ignore: isTest, // در تست true باشه
      };

      const response = await Api.post(
        `${API_BASE_URL}/Customer/verify-payment`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const { Success, Message, ignore, PaymentUrl, Status, PaymentStatus } = response.data;

      if (!Success) {
        return rejectWithValue(Message || "تأیید پرداخت با خطا مواجه شد.");
      }

      return {
        ignore,
        status: Status,
        paymentStatus: PaymentStatus,
        paymentUrl: PaymentUrl,
      };
    } catch (err) {
      return rejectWithValue("ارتباط با سرور جهت تأیید پرداخت ناموفق بود.");
    }
  }
);



// ساخت Slice
const requestSlice = createSlice({
  name: "request",
  initialState: {
    loading: false,
    error: null,
    RequestIds: [],
    totalPrice: 0,
    data: null,
  },
  reducers: {
    resetRequest: (state) => {
      state.loading = false;
      state.error = null;
      state.RequestIds = [];
      state.totalPrice = 0;
      state.data = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.RequestIds = [action.payload.RequestId];
        state.totalPrice = action.payload.TotalPrice;
      })
      .addCase(sendRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(initiatePayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initiatePayment.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(initiatePayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyPayment.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(verifyPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
      
  },
});

// توابع کمکی
const formatDataBeforeSending = (data) => ({
  CityId: 1,
  Address: data.fullAddress || "آدرس وارد نشده",
  Latitude: data.location?.lat || 0,
  Longitude: data.location?.lng || 0,
  AvailableTimeSlotIds: Array.isArray(data.AvailableTimeSlotIds)
    ? data.AvailableTimeSlotIds.map(Number)
    : [],
  Items: Array.isArray(data.coolerSelection)
    ? data.coolerSelection.map((cooler) => ({
        CoolerUnitId: cooler.Id || 0,
        Quantity: cooler.count || 0,
        Notes: data.Notes || "یادداشت وارد نشده",
        ServiceIds: Array.isArray(cooler.selectedServices)
          ? cooler.selectedServices
              .filter((s) => s.Selected)
              .map((s) => s.ServiceId)
          : [],
      }))
    : [],
  
    DeliveryTimeSlotId: data.DeliveryTimeSlotId || 0,
    
  
});

export const { resetRequest } = requestSlice.actions;
export default requestSlice.reducer;
