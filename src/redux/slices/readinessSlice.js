// src/redux/slices/readinessSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../services/Api";

// برای دریافت وضعیت فعلی آمادگی از سرور (اختیاری)
export const fetchReadiness = createAsyncThunk(
  "readiness/fetchReadiness",
  async (token, thunkAPI) => {
    try {
      Api.defaults.headers.Authorization = `Bearer ${token}`;
      const response = await Api.get("/Technician/readiness");
      return response.data.isReady;
    } catch (err) {
      return thunkAPI.rejectWithValue("خطا در دریافت وضعیت آمادگی");
    }
  }
);

// برای بروزرسانی وضعیت آمادگی در سرور
export const updateReadiness = createAsyncThunk(
  "readiness/updateReadiness",
  async ({ token, isReady }, thunkAPI) => {
    try {
      Api.defaults.headers.Authorization = `Bearer ${token}`;
      const response = await Api.post("/Technician/readiness", { isReady });
      return response.data.isReady;
    } catch (err) {
      return thunkAPI.rejectWithValue("خطا در بروزرسانی وضعیت آمادگی");
    }
  }
);

const readinessSlice = createSlice({
  name: "readiness",
  initialState: {
    isReady: false,
    loading: false,
    error: null,
  },
  reducers: {
    toggleReadyLocally: (state) => {
      state.isReady = !state.isReady;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReadiness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReadiness.fulfilled, (state, action) => {
        state.loading = false;
        state.isReady = action.payload;
      })
      .addCase(fetchReadiness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateReadiness.fulfilled, (state, action) => {
        state.isReady = action.payload;
      })
      .addCase(updateReadiness.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { toggleReadyLocally } = readinessSlice.actions;
export default readinessSlice.reducer;
