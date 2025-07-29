import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../services/Api";
import { API_BASE_URL } from "../../services/Api";

// 📦 ارسال مستقیم QR Code ها
export const sendQrCodes = createAsyncThunk(
  "qrScanner/sendQrCodes",
  async (qrCodes, { rejectWithValue }) => {
    try {
      const res = await Api.post(`${API_BASE_URL}/Courier/deliver-request`, {
        qrCodes,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "ارسال با خطا مواجه شد"
      );
    }
  }
);

// 🎯 ارسال سریال‌نامبرها
export const assignSerialNumbers = createAsyncThunk(
  "qrScanner/assignSerialNumbers",
  async ({ serialNumbers }, { rejectWithValue }) => {
    try {
      const res = await Api.post(
        `${API_BASE_URL}/Courier/assign-serial-numbers`,
        {
          SerialNumbers: serialNumbers,
        }
      );

      if (!res.data.Success) {
        return rejectWithValue(
          res.data.Errors?.join(" / ") ||
            res.data.Message ||
            "خطا در تخصیص سریال‌نامبر"
        );
      }

      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "خطای ناشناخته از سرور"
      );
    }
  }
);

// 📥 دریافت کدهای QR در انتظار
export const pendingQrCodes = createAsyncThunk(
  "qrScanner/pendingQrCodes",
  async (_, { rejectWithValue }) => {
    try {
      const res = await Api.get(`${API_BASE_URL}/Courier/pending-coolers`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "خطا در دریافت کدهای QR"
      );
    }
  }
);

const qrScannerSlice = createSlice({
  name: "qrScanner",
  initialState: {
    qrCodes: [], // برای deliver-request
    assignments: [], // 🆕 فقط یک آرایه QRCode
    assignStatus: "idle",
    assignError: null,
    status: "idle",
    error: null,
    pendingQrCodesList: [],
    pendingStatus: "idle",
    pendingError: null,
    assignMessage: null,
    assignCount: 0,
  },
  reducers: {
    addQrCode: (state, action) => {
      const code = action.payload.code?.trim();
      if (code && !state.assignments.includes(code)) {
        state.assignments.push(code);
      }
    },
    resetQrCodes: (state) => {
      state.assignments = [];
    },
    removeQrCode: (state, action) => {
      const index = action.payload;
      if (index >= 0 && index < state.assignments.length) {
        state.assignments.splice(index, 1);
      }
    },
  },
  extraReducers: (builder) => {
    builder

      // 📤 ارسال کد QR
      .addCase(sendQrCodes.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(sendQrCodes.fulfilled, (state) => {
        state.status = "succeeded";
        state.qrCodes = [];
      })
      .addCase(sendQrCodes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // 🎯 ارسال سریال‌نامبر
      .addCase(assignSerialNumbers.pending, (state) => {
        state.assignStatus = "loading";
        state.assignError = null;
        state.assignMessage = null; 
        state.assignCount = 0; 
      })

      .addCase(assignSerialNumbers.fulfilled, (state, action) => {
        state.assignStatus = "succeeded";
        state.assignments = [];
        state.assignMessage = action.payload.Message || "ارسال موفقیت‌آمیز بود";
        state.assignCount = action.payload.SuccessCount || 0;
      })

      .addCase(assignSerialNumbers.rejected, (state, action) => {
        state.assignStatus = "failed";
        state.assignError = action.payload;
      })

      // 📥 دریافت QRهای در انتظار
      .addCase(pendingQrCodes.pending, (state) => {
        state.pendingStatus = "loading";
        state.pendingError = null;
      })
      .addCase(pendingQrCodes.fulfilled, (state, action) => {
        state.pendingStatus = "succeeded";
        state.pendingQrCodesList = action.payload?.CoolerGroups || [];
      })
      .addCase(pendingQrCodes.rejected, (state, action) => {
        state.pendingStatus = "failed";
        state.pendingError = action.payload;
      });
  },
});

export const { addQrCode, resetQrCodes, removeQrCode } = qrScannerSlice.actions;
export default qrScannerSlice.reducer;
