import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";

// Thunks

export const fetchServiceAreaList = createAsyncThunk(
  "serviceArea/fetchServiceAreaList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get(`${API_BASE_URL}/Technician/cities-and-areas`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const addServiceArea = createAsyncThunk(
  "serviceArea/addServiceArea",
  async ({ ServiceAreaIds }, { rejectWithValue }) => {
    try {
      const response = await Api.post(
        `${API_BASE_URL}/Technician/service-area`,
        { ServiceAreaIds }
      );
      return { ...response.data, ServiceAreaIds }; // ارسال همه IDها به reducer در صورت نیاز
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const deleteServiceArea = createAsyncThunk(
  "serviceArea/deleteServiceArea",
  async (areaId, { rejectWithValue }) => {
    try {
      const response = await Api.delete(`${API_BASE_URL}/Technician/service-area/${areaId}`);
      return { ...response.data, areaId }; // اضافه کردن ID برای استفاده در reducer
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Slice

const serviceAreaSlice = createSlice({
  name: "serviceArea",
  initialState: {
    cities: [],
    areas: [],
    selected: [],
    loading: false,
    error: null,
    message: null,
  },
  reducers: {
    clearServiceAreaMessage: (state) => {
      state.message = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchServiceAreaList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceAreaList.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload.cities || [];
        state.areas = action.payload.serviceAreas || [];
        state.selected = action.payload.selectedServiceAreas || []; // اگر API داشته باشد
        state.message = action.payload.Message || "لیست مناطق با موفقیت بارگذاری شد.";
      })
      .addCase(fetchServiceAreaList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addServiceArea.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addServiceArea.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.Message || "منطقه با موفقیت اضافه شد.";

        const area = state.areas.find((a) => a.Id === action.payload.ServiceAreaId);
        if (area && !state.selected.find((a) => a.Id === area.Id)) {
          state.selected.push(area);
        }
      })
      .addCase(addServiceArea.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteServiceArea.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteServiceArea.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.Message || "منطقه با موفقیت حذف شد.";

        state.selected = state.selected.filter(
          (a) => a.Id !== action.payload.areaId
        );
      })
      .addCase(deleteServiceArea.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearServiceAreaMessage } = serviceAreaSlice.actions;
export default serviceAreaSlice.reducer;
