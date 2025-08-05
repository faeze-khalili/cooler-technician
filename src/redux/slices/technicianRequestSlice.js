import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";
// Base API URL

// 📦 Async Thunks

export const fetchTodayRequests = createAsyncThunk(
  "requests/fetchToday",
  async (_, thunkAPI) => {
    try {
      const res = await Api.get(`${API_BASE_URL}/technician/Request/today`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchFutureRequests = createAsyncThunk(
  "requests/fetchFuture",
  async (_, thunkAPI) => {
    try {
      const res = await Api.get(`${API_BASE_URL}/technician/Request/future`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchPastRequests = createAsyncThunk(
  "requests/fetchPast",
  async (_, thunkAPI) => {
    try {
      const res = await Api.get(`${API_BASE_URL}/technician/Request/past`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchRequestById = createAsyncThunk(
  "requests/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await Api.get(`${API_BASE_URL}/technician/Request/${id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const completeRequest = createAsyncThunk(
  "requests/complete",
  async (requestData, thunkAPI) => {
    try {
      const res = await Api.post(
        `${API_BASE_URL}/technician/Request/complete`,
        {
          ItemDetailId: requestData.ItemDetailId,
          Notes: requestData.Notes || "",
          TechnicianConfirmationCode: requestData.TechnicianConfirmationCode,
          ElectricMeterNumber: requestData.ElectricMeterNumber,
          BillNumber: requestData.BillNumber || "",
          QRCode: requestData.QRCode || "",
        }
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const uploadInstallationPhotos = createAsyncThunk(
  "requests/uploadPhotos",
  async (
    {
      ItemDetailId,
      MotorPhotoBase64,
      InstallationPhotoBase64,
      ServicePhotoBase64,
    },
    thunkAPI
  ) => {
    try {
      const res = await Api.post(
        `${API_BASE_URL}/technician/Request/upload-installation-photos`,
        {
          ItemDetailId,
          MotorPhotoBase64,
          InstallationPhotoBase64,
          ServicePhotoBase64,
        }
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const cancelRequest = createAsyncThunk(
  "requests/cancel",
  async ({ id, reason }, thunkAPI) => {
    try {
      const res = await Api.post(
        `${API_BASE_URL}/technician/Request/cancel/${id}`,
        { Reason: reason }
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// 🧠 Initial State
const initialState = {
  today: { data: [], loading: false, error: null },
  future: { data: [], loading: false, error: null },
  past: { data: [], loading: false, error: null },
  current: { data: null, loading: false, error: null },
  complete: { success: false, loading: false, error: null },
  upload: { success: false, loading: false, error: null },
  cancel: { success: false, loading: false, error: null },
};

// 🧩 Slice
const technicianRequestSlice = createSlice({
  name: "technicianRequests",
  initialState,
  reducers: {
    resetCompleteStatus: (state) => {
      state.complete = { success: false, loading: false, error: null };
    },
    resetUploadStatus: (state) => {
      state.upload = { success: false, loading: false, error: null };
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟦 TODAY
      .addCase(fetchTodayRequests.pending, (state) => {
        state.today.loading = true;
        state.today.error = null;
      })
      .addCase(fetchTodayRequests.fulfilled, (state, action) => {
        state.today.loading = false;
        state.today.data = action.payload;
      })
      .addCase(fetchTodayRequests.rejected, (state, action) => {
        state.today.loading = false;
        state.today.error = action.payload;
      })

      // 🟩 FUTURE
      .addCase(fetchFutureRequests.pending, (state) => {
        state.future.loading = true;
        state.future.error = null;
      })
      .addCase(fetchFutureRequests.fulfilled, (state, action) => {
        state.future.loading = false;
        state.future.data = action.payload;
      })
      .addCase(fetchFutureRequests.rejected, (state, action) => {
        state.future.loading = false;
        state.future.error = action.payload;
      })

      // 🟥 PAST
      .addCase(fetchPastRequests.pending, (state) => {
        state.past.loading = true;
        state.past.error = null;
      })
      .addCase(fetchPastRequests.fulfilled, (state, action) => {
        state.past.loading = false;
        state.past.data = action.payload;
      })
      .addCase(fetchPastRequests.rejected, (state, action) => {
        state.past.loading = false;
        state.past.error = action.payload;
      })

      // 🟨 BY ID
      .addCase(fetchRequestById.pending, (state) => {
        state.current.loading = true;
        state.current.error = null;
      })
      .addCase(fetchRequestById.fulfilled, (state, action) => {
        state.current.loading = false;
        state.current.data = action.payload;
      })
      .addCase(fetchRequestById.rejected, (state, action) => {
        state.current.loading = false;
        state.current.error = action.payload;
      })

      // ✅ COMPLETE - با پشتیبانی از فیلدهای جدید
      .addCase(completeRequest.pending, (state) => {
        state.complete.loading = true;
        state.complete.success = false;
        state.complete.error = null;
      })
      .addCase(completeRequest.fulfilled, (state, action) => {
        state.complete.loading = false;
        state.complete.success = true;
        state.complete.error = null;
        // می‌توانید پاسخ API را هم ذخیره کنید
        // state.complete.data = action.payload;
      })
      .addCase(completeRequest.rejected, (state, action) => {
        state.complete.loading = false;
        state.complete.success = false;
        state.complete.error = action.payload;
      })

      // 📸 UPLOAD
      .addCase(uploadInstallationPhotos.pending, (state) => {
        state.upload.loading = true;
        state.upload.success = false;
        state.upload.error = null;
      })
      .addCase(uploadInstallationPhotos.fulfilled, (state) => {
        state.upload.loading = false;
        state.upload.success = true;
      })
      .addCase(uploadInstallationPhotos.rejected, (state, action) => {
        state.upload.loading = false;
        state.upload.error = action.payload;
      })
      // 🟥 CANCEL
      .addCase(cancelRequest.pending, (state) => {
        state.cancel.loading = true;
        state.cancel.success = false;
        state.cancel.error = null;
      })
      .addCase(cancelRequest.fulfilled, (state, action) => {
        state.cancel.loading = false;
        state.cancel.success = true;
        state.cancel.error = null;
        // state.cancel.data = action.payload;
      })
      .addCase(cancelRequest.rejected, (state, action) => {
        state.cancel.loading = false;
        state.cancel.success = false;
        state.cancel.error = action.payload;
      });
  },
});

// 🛠️ Export actions and reducer
export const { resetCompleteStatus, resetUploadStatus, resetCancelStatus } = technicianRequestSlice.actions;
  technicianRequestSlice.actions;
export default technicianRequestSlice.reducer;
