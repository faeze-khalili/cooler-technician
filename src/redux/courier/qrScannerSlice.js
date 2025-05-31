// src/redux/qrScannerSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const sendQrCodes = createAsyncThunk(
  'qrScanner/sendQrCodes',
  async (qrCodes, { rejectWithValue }) => {
    try {
      const res = await fetch('/api/Courier/deliver-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrCodes }),
      });
      if (!res.ok) throw new Error('ارسال با خطا مواجه شد');
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ✅ thunk جدید: اختصاص سریال‌نامبرها به کولر
export const assignSerialNumbers = createAsyncThunk(
  'qrScanner/assignSerialNumbers',
  async ({ coolerId, serialNumbers }, { rejectWithValue }) => {
    try {
      const res = await fetch('/api/Courier/assign-serial-numbers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          Assignments: [
            {
              CoolerId: coolerId,
              SerialNumbers: serialNumbers,
            },
          ],
        }),
      });
      if (!res.ok) throw new Error('خطا در اختصاص سریال‌نامبر');
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const qrScannerSlice = createSlice({
  name: 'qrScanner',
  initialState: {
    qrCodes: [],
    status: 'idle',
    error: null,
    assignStatus: 'idle',
    assignError: null,
  },
  reducers: {
    addQrCode: (state, action) => {
      if (!state.qrCodes.includes(action.payload)) {
        state.qrCodes.push(action.payload);
      }
    },
    resetQrCodes: (state) => {
      state.qrCodes = [];
    },
  },
  extraReducers: (builder) => {
    builder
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

      // 🎯 assignSerialNumbers status
      .addCase(assignSerialNumbers.pending, (state) => {
        state.assignStatus = 'loading';
        state.assignError = null;
      })
      .addCase(assignSerialNumbers.fulfilled, (state) => {
        state.assignStatus = 'succeeded';
        state.qrCodes = [];
      })
      .addCase(assignSerialNumbers.rejected, (state, action) => {
        state.assignStatus = 'failed';
        state.assignError = action.payload;
      });
  },
});

export const { addQrCode, resetQrCodes } = qrScannerSlice.actions;
export default qrScannerSlice.reducer;
