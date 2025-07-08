// src/redux/slices/assignmentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";

export const fetchPendingAssignments = createAsyncThunk(
  "assignment/fetchPending",
  async ({ currentLat, currentLng }, { rejectWithValue }) => {
    try {
      const response = await Api.get(
        `${API_BASE_URL}/technician/assignments/pending`,
        {
          params: { currentLat, currentLng },
        }
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const acceptAssignment = createAsyncThunk(
  "assignment/accept",
  async (id, { rejectWithValue }) => {
    try {
      const response = await Api.post(
        `${API_BASE_URL}/technician/assignments/${id}/accept`
      );
      return { id, data: response.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
      
    }
  }
);

const initialState = {
  pendingAssignments: [],
  loading: false,
  error: null,
  acceptedAssignment: null,
  serverMessage: null, // وضعیت جدید برای پیام سرور
};

const assignmentSlice = createSlice({
  name: "assignment",
  initialState,
  reducers: {
    clearAcceptedAssignment(state) {
      state.acceptedAssignment = null;
    },
    clearAssignmentError(state) {
      state.error = null;
    },
    clearServerMessage(state) {
      state.serverMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingAssignments.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.serverMessage = null;
      })
      .addCase(fetchPendingAssignments.fulfilled, (state, action) => {
        state.loading = false;

        state.pendingAssignments = action.payload.Assignment || [];
        state.serverMessage = action.payload.Message || null;
      })
      .addCase(fetchPendingAssignments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.serverMessage = null;
      })
      .addCase(acceptAssignment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.serverMessage = null;
      })
      .addCase(acceptAssignment.fulfilled, (state, action) => {
        state.loading = false;
        state.acceptedAssignment = action.payload;

        // فقط اگر pendingAssignments آرایه بود، فیلتر کن
        state.pendingAssignments = Array.isArray(state.pendingAssignments)
          ? state.pendingAssignments.filter((a) => a.id !== action.payload.id)
          : [];

        state.serverMessage = action.payload.data.Message || null;
      })

      .addCase(acceptAssignment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.serverMessage = null;
      });
  },
});

export const {
  clearAcceptedAssignment,
  clearAssignmentError,
  clearServerMessage,
} = assignmentSlice.actions;
export default assignmentSlice.reducer;
