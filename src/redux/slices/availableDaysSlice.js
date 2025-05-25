import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";

// API URLs
const AVAILABLE_DAYS_URL = `${API_BASE_URL}/Customer/available-TimeSlot`;
const TIME_SLOT_SELECTION_URL = (id) => `${API_BASE_URL}/Delivery/time-slots/${id}`;

// Thunks
export const fetchAvailableDays = createAsyncThunk(
  'availableDays/fetchAvailableDays',
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get(AVAILABLE_DAYS_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const selectTimeSlot = createAsyncThunk(
  'availableDays/selectTimeSlot',
  async (timeSlotId, { rejectWithValue }) => {
    try {
      const response = await Api.get(TIME_SLOT_SELECTION_URL(timeSlotId));
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Slice
const availableDaysSlice = createSlice({
  name: 'availableDays',
  initialState: {
    days: [],
    selectedTimeSlot: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedTimeSlot: (state) => {
      state.selectedTimeSlot = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Available Days
      .addCase(fetchAvailableDays.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAvailableDays.fulfilled, (state, action) => {
        state.loading = false;
        state.days = action.payload;
      })
      .addCase(fetchAvailableDays.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Select Time Slot
      .addCase(selectTimeSlot.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(selectTimeSlot.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTimeSlot = action.payload;
      })
      .addCase(selectTimeSlot.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearSelectedTimeSlot } = availableDaysSlice.actions;
export default availableDaysSlice.reducer;
