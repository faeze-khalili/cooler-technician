import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api, { API_BASE_URL } from "../../services/Api";

// ارسال درخواست
export const sendRequest = createAsyncThunk(
  "request/send",
  async (formData, { rejectWithValue }) => {
    console.log("Sending request with data:", formData);
    try {
      const response = await Api.post(
        `${API_BASE_URL}/Customer/request`,
        formatDataBeforeSending(formData),
      );
      console.log("Response from server:", formatDataBeforeSending(formData));
      const { Message, RequestId, Success, TotalPrice } = response.data;
      if (!Success)
        return rejectWithValue(Message || "مشکلی در ارسال سفارش رخ داده");
      return { RequestId, TotalPrice };
    } catch (err) {
      return rejectWithValue("مشکلی در ارتباط با سرور رخ داده است.");
    }
  }
);

//discount code
export const applyDiscountCode = createAsyncThunk(
  "request/applyDiscount",
  async ({ requestIds, discountCode }, { rejectWithValue }) => {
    try {
      const response = await Api.post(
        `${API_BASE_URL}/Customer/request/initiate-payment`,
        {
          RequestId: requestIds[0],
          DiscountCode: discountCode || null,
        }
      );
      const { Success, Message, TotalPrice, DiscountPrice } = response.data;
      if (!Success) {
        return rejectWithValue(Message || "خطا در اعمال کد تخفیف");
      }
      return { TotalPrice, DiscountPrice };
    } catch (error) {
      const message =
        error.response?.data?.Message ||
        error.response?.data?.message ||
        error.message ||
        "خطا در اعمال کد تخفیف. لطفاً دوباره تلاش کنید.";
      return rejectWithValue(message);
    }
  }
);

// آغاز پرداخت
export const initiatePayment = createAsyncThunk(
  "request/payment",
  async ({ requestIds, discountCode = null }, { rejectWithValue }) => {
    try {
      const response = await Api.post(
        `${API_BASE_URL}/Customer/request/initiate-payment`,
        {
          RequestId: requestIds[0],
          DiscountCode: discountCode || null, 
        }
      );

      const { Success, PaymentUrl, Message } = response.data;

      if (!Success || !PaymentUrl) {
        return rejectWithValue(Message || "خطا در پردازش پرداخت");
      }

      return { paymentUrl: PaymentUrl };
    } catch (error) {
      const message =
        error.response?.data?.Message ||
        error.response?.data?.message ||
        error.message ||
        "پرداخت انجام نشد. لطفاً دوباره تلاش کنید.";
      return rejectWithValue(message);
    }
  }
);


export const verifyPayment = createAsyncThunk(
  "request/verify",
  async ({ authority, requestId }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");

      const payload = {
        TransactionId: authority,
        RequestId: requestId,
      };

      console.log("🎯 Sending payload to server:", payload);

      const response = await Api.post(
        `${API_BASE_URL}/Customer/verify-payment`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const { Success, Message, PaymentStatus, Status } = response.data;
      console.log("response payment", response.data);

      if (!Success) {
        return rejectWithValue(Message || "تأیید پرداخت با خطا مواجه شد.");
      }
      return {
        success: true,
        status: Status,
        paymentStatus: PaymentStatus,
        message: Message,
      };
    } catch (err) {
      console.error("🔥 ERROR in verifyPayment:", err.response?.data || err);
      if (err.response?.data) {
        const errorMessage =
          typeof err.response.data === "string"
            ? err.response.data
            : err.response.data.Message || "خطای ناشناخته‌ای رخ داده است.";
        return rejectWithValue(errorMessage);
      }

    }
  }
);

export const verifyPaymentBankMelli = createAsyncThunk(
  "payment/verifyBankMelli",
  async ({ Token, OrderId }, { rejectWithValue }) => {
    try {
      const response = await Api.post("/Customer/payment/verify/bankmelli", {
        Token,
        OrderId,
      });

      return response.data; // فرض بر اینه که { success, status, message, ... } برمی‌گرده
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "خطای ناشناخته هنگام تأیید پرداخت" }
      );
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
      })
      .addCase(verifyPaymentBankMelli.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyPaymentBankMelli.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(verifyPaymentBankMelli.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(applyDiscountCode.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(applyDiscountCode.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
     
    })
    .addCase(applyDiscountCode.rejected, (state, action) => {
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
    : Array.isArray(data.selectedTimeSlots)
    ? data.selectedTimeSlots.map(Number)
    : [],
  Items: Array.isArray(data.coolerSelection)
    ? data.coolerSelection.map((cooler) => ({
        CoolerUnitId: cooler.Id || 0,
        Quantity: cooler.count || 0,
        Notes: data.Notes || "یادداشت وارد نشده",
        Services: Array.isArray(cooler.selectedServices)
          ? cooler.selectedServices
              .filter((s) => s.Selected === 1)
              .map((s) => ({
                ServiceId: s.ServiceId,
                Quantity: s.Quantity || 1,
              }))
          : [],
      }))
    : [],
  DeliveryTimeSlotId:
    data.DeliveryTimeSlotId || data.deliveryTime?.timeSlotId || 0,
  PostCode: data.postCode || 0,
});

export const { resetRequest } = requestSlice.actions;
export default requestSlice.reducer;
