import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from '../../services/Api';
import Api from '../../services/Api';
import { toast } from "react-toastify";


export const fetchServiceAreaList = createAsyncThunk(
  "serviceArea/fetchList",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await Api.get(
        `${API_BASE_URL}/Technician/cities-and-areas`
        , {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در دریافت اطلاعات");
    }
  }
);

export const addServiceArea = createAsyncThunk(
  "serviceArea/add",
  async (areaId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
    const response =  await Api.post(
        `${API_BASE_URL}/Technician/service-area`
        ,
        { ServiceAreaId: areaId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.Success) {
        toast.success(response.data.Message);  // نمایش پیغام با toast
      }
      return areaId;
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در ثبت منطقه");
    }
  }
);

export const deleteServiceArea = createAsyncThunk(
  "serviceArea/delete",
  async (areaId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
    const response =  await Api.delete(
     `${API_BASE_URL}/Technician/service-area/${areaId}`
        , {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.Success) {
        toast.success(response.data.Message);  // نمایش پیغام با toast
      }
      return areaId;
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در حذف منطقه");
    }
  }
);

const serviceAreaSlice = createSlice({
  name: "serviceArea",
  initialState: {
    cities: [],
    areas: [],
    selected: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServiceAreaList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceAreaList.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload.cities;
        state.areas = action.payload.serviceAreas;
      })
      .addCase(fetchServiceAreaList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addServiceArea.fulfilled, (state, action) => {
        const area = state.areas.find((a) => a.Id === action.payload);
        if (area && !state.selected.find((a) => a.Id === area.Id)) {
          state.selected.push(area);
        }
      })
      .addCase(deleteServiceArea.fulfilled, (state, action) => {
        state.selected = state.selected.filter((a) => a.Id !== action.payload);
      });
  },
});

export default serviceAreaSlice.reducer;
