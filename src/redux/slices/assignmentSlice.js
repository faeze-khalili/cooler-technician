// src/redux/slices/assignmentSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";


export const fetchPendingAssignments = createAsyncThunk(
  'assignment/fetchPending',
  async ({ currentLat, currentLng }, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/technician/assignments/pending`, {
        params: { currentLat, currentLng },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const acceptAssignment = createAsyncThunk(
  'assignment/accept',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/technician/assignments/${id}/accept`);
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
};

const assignmentSlice = createSlice({
  name: 'assignment',
  initialState,
  reducers: {
    clearAcceptedAssignment(state) {
      state.acceptedAssignment = null;
    },
    clearAssignmentError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingAssignments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingAssignments.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingAssignments = action.payload;
      })
      .addCase(fetchPendingAssignments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(acceptAssignment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(acceptAssignment.fulfilled, (state, action) => {
        state.loading = false;
        state.acceptedAssignment = action.payload;
        state.pendingAssignments = state.pendingAssignments.filter(
          (a) => a.id !== action.payload.id
        );
      })
      .addCase(acceptAssignment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAcceptedAssignment, clearAssignmentError } = assignmentSlice.actions;
export default assignmentSlice.reducer;
