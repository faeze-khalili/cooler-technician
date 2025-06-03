import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Api from '../../services/Api';
import { API_BASE_URL } from '../../services/Api';

// 📦 ارسال کدهای QR برای ثبت تحویل کالا
export const sendQrCodes = createAsyncThunk(
  'qrScanner/sendQrCodes',
  async (qrCodes, { rejectWithValue }) => {
    try {
      const res = await Api.post(`${API_BASE_URL}/Courier/deliver-request`, {
        qrCodes,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'ارسال با خطا مواجه شد');
    }
  }
);

// 🎯 اختصاص سریال‌نامبرها به کولر
export const assignSerialNumbers = createAsyncThunk(
  'qrScanner/assignSerialNumbers',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await Api.post(`${API_BASE_URL}/Courier/assign-serial-numbers`, payload);

      if (!res.data.Success) {
        return rejectWithValue(res.data.Errors?.join(" / ") || res.data.Message || "خطا در تخصیص سریال‌نامبر");
      }

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "خطای ناشناخته از سرور");
    }
  }
);


// 📥 دریافت QRهای در انتظار
export const pendingQrCodes = createAsyncThunk(
  'qrScanner/pendingQrCodes',
  async (_, { rejectWithValue }) => {
    try {
      const res = await Api.get(`${API_BASE_URL}/Courier/pending-coolers`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'خطا در دریافت کدهای QR');
    }
  }
);

const qrScannerSlice = createSlice({
  name: 'qrScanner',
  initialState: {
    qrCodes: [],
    status: 'idle',
    error: null,
    
    assignments: {},
    assignStatus: 'idle',
    assignError: null,

    pendingQrCodesList: [],
    pendingStatus: 'idle',
    pendingError: null,
  },
  reducers: {
   addQrCode: (state, action) => {
  const { coolerId, code } = action.payload;
  if (!coolerId || !code) return;

  const normalized = code.trim();
  if (!state.assignments[coolerId]) {
    state.assignments[coolerId] = [];
  }

  if (!state.assignments[coolerId].includes(normalized)) {
    state.assignments[coolerId].push(normalized);
  }
},

resetQrCodes: (state) => {
  state.assignments = {};
}

  },
  extraReducers: (builder) => {
    builder
      // ⏳ ارسال QR
      .addCase(sendQrCodes.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(sendQrCodes.fulfilled, (state) => {
        state.status = 'succeeded';
        state.qrCodes = [];
      })
      .addCase(sendQrCodes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // ✅ ثبت سریال‌نامبر
      .addCase(assignSerialNumbers.pending, (state) => {
        state.assignStatus = 'loading';
        state.assignError = null;
      })
      .addCase(assignSerialNumbers.fulfilled, (state) => {
  state.assignStatus = 'succeeded';
  state.assignments = {}; // پاک کردن QRها بعد از ارسال موفق
})

      .addCase(assignSerialNumbers.rejected, (state, action) => {
        state.assignStatus = 'failed';
        state.assignError = action.payload;
      })

      // 📥 دریافت QRهای در انتظار
      .addCase(pendingQrCodes.pending, (state) => {
        state.pendingStatus = 'loading';
        state.pendingError = null;
      })
      .addCase(pendingQrCodes.fulfilled, (state, action) => {
        state.pendingStatus = 'succeeded';
state.pendingQrCodesList = action.payload?.CoolerGroups || [];
      })
      .addCase(pendingQrCodes.rejected, (state, action) => {
        state.pendingStatus = 'failed';
        state.pendingError = action.payload;
      });
  },
});

export const { addQrCode, resetQrCodes } = qrScannerSlice.actions;
export default qrScannerSlice.reducer;
