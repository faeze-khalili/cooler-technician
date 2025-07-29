import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api, { API_BASE_URL } from "../../services/Api";



// 1. ثبت امتیاز تکنسین
export const rateTechnician = createAsyncThunk(
  'technicianRating/rateTechnician',
  async ({ requestId, rating, comment }, { rejectWithValue }) => {
    try {
      const response = await Api.post(`${API_BASE_URL}/Customer/TechnicianRating/rate`, {
        RequestId: requestId,
        Rating: rating,
        Comment: comment
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 2. دریافت لیست امتیازها برای یک درخواست خاص
export const fetchRatingsByRequestId = createAsyncThunk(
  'technicianRating/fetchRatingsByRequestId',
  async (requestId, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/Customer/TechnicianRating/request/${requestId}`);
      return { requestId, ratings: response.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 3. دریافت میانگین امتیاز تکنسین
export const fetchTechnicianAverageRating = createAsyncThunk(
  'technicianRating/fetchTechnicianAverageRating',
  async (technicianId, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/Customer/TechnicianRating/technician/${technicianId}/average`);
      return { technicianId, average: response.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const technicianRatingSlice = createSlice({
  name: 'technicianRating',
  initialState: {
    rateStatus: 'idle',
    rateError: null,

    ratingsByRequest: {},
    fetchRatingsStatus: 'idle',
    fetchRatingsError: null,

    technicianAverages: {},
    fetchAverageStatus: 'idle',
    fetchAverageError: null,
  },
  reducers: {
    clearErrors(state) {
      state.rateError = null;
      state.fetchRatingsError = null;
      state.fetchAverageError = null;
    }
  },
  extraReducers: (builder) => {
    // ✅ ثبت امتیاز
    builder
      .addCase(rateTechnician.pending, (state) => {
        state.rateStatus = 'loading';
        state.rateError = null;
      })
      .addCase(rateTechnician.fulfilled, (state) => {
        state.rateStatus = 'succeeded';
      })
      .addCase(rateTechnician.rejected, (state, action) => {
        state.rateStatus = 'failed';
        state.rateError = action.payload;
      });

    // ✅ لیست امتیازهای یک درخواست خاص
    builder
      .addCase(fetchRatingsByRequestId.pending, (state) => {
        state.fetchRatingsStatus = 'loading';
        state.fetchRatingsError = null;
      })
      .addCase(fetchRatingsByRequestId.fulfilled, (state, action) => {
        const { requestId, ratings } = action.payload;
        state.fetchRatingsStatus = 'succeeded';
        state.ratingsByRequest[requestId] = ratings;
      })
      .addCase(fetchRatingsByRequestId.rejected, (state, action) => {
        state.fetchRatingsStatus = 'failed';
        state.fetchRatingsError = action.payload;
      });

    // ✅ میانگین امتیاز تکنسین
    builder
      .addCase(fetchTechnicianAverageRating.pending, (state) => {
        state.fetchAverageStatus = 'loading';
        state.fetchAverageError = null;
      })
      .addCase(fetchTechnicianAverageRating.fulfilled, (state, action) => {
        const { technicianId, average } = action.payload;
        state.fetchAverageStatus = 'succeeded';
        state.technicianAverages[technicianId] = average;
      })
      .addCase(fetchTechnicianAverageRating.rejected, (state, action) => {
        state.fetchAverageStatus = 'failed';
        state.fetchAverageError = action.payload;
      });
  }
});

export const { clearErrors } = technicianRatingSlice.actions;
export default technicianRatingSlice.reducer;
