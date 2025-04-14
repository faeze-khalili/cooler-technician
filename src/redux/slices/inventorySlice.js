import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_BASE_URL } from '../../services/Api';
import Api from '../../services/Api';
import { toast } from "react-toastify";

// 1. GET لیست انبار
export const fetchInventory = createAsyncThunk(
  'inventory/fetchInventory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get(
        `${API_BASE_URL}/technician/Inventory`
    );
    if (response.data) {
        toast.success(response.data.Message);  // نمایش پیغام با toast
      }
      return response.data;  
    } catch (error) {
      return rejectWithValue(error.response?.data || 'خطا در بارگذاری انبار');
    }
  }
);

// 2. GET جزئیات انبار با شناسه خاص
export const fetchInventoryById = createAsyncThunk(
  'inventory/fetchInventoryById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await Api.get(
        `${API_BASE_URL}/technician/Inventory/${id}`
    );
      return response.data;  // داده‌های انبار با شناسه خاص
    } catch (error) {
      return rejectWithValue(error.response?.data || 'خطا در بارگذاری انبار');
    }
  }
);

// 3. PUT درخواست تغییر وضعیت انبار
export const updateInventoryStatus = createAsyncThunk(
  'inventory/updateInventoryStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await Api.put(
        `${API_BASE_URL}/technician/Inventory/${id}/status`
        , { status });
      return response.data;  // داده‌های بروزرسانی شده
    } catch (error) {
      return rejectWithValue(error.response?.data || 'خطا در به‌روزرسانی وضعیت انبار');
    }
  }
);

// 4. POST درخواست تأمین کالا
export const requestReplenishment = createAsyncThunk(
  'inventory/requestReplenishment',
  async (requestData, { rejectWithValue }) => {
    try {
      const response = await Api.post(
        `${API_BASE_URL}/technician/Inventory/request-replenishment`
        , requestData);
      return response.data;  // داده‌های درخواست تأمین
    } catch (error) {
      return rejectWithValue(error.response?.data || 'خطا در ثبت درخواست تأمین کالا');
    }
  }
);

// 5. GET درخواست‌های تأمین کالا
export const fetchReplenishmentRequests = createAsyncThunk(
  'inventory/fetchReplenishmentRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get(
        `${API_BASE_URL}/technician/Inventory/replenishment-requests`
    );
      return response.data;  // داده‌های درخواست‌های تأمین کالا
    } catch (error) {
      return rejectWithValue(error.response?.data || 'خطا در بارگذاری درخواست‌های تأمین کالا');
    }
  }
);

// اسلایس انبار
const inventorySlice = createSlice({
  name: 'inventory',
  initialState: {
    inventoryList: [],
    inventoryDetails: null,
    replenishmentRequests: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 1. بارگذاری انبار
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.inventoryList = action.payload;
        state.error = null;
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 2. بارگذاری جزئیات انبار با شناسه
      .addCase(fetchInventoryById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInventoryById.fulfilled, (state, action) => {
        state.loading = false;
        state.inventoryDetails = action.payload;
        state.error = null;
      })
      .addCase(fetchInventoryById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 3. بروزرسانی وضعیت انبار
      .addCase(updateInventoryStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateInventoryStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(updateInventoryStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 4. ثبت درخواست تأمین کالا
      .addCase(requestReplenishment.pending, (state) => {
        state.loading = true;
      })
      .addCase(requestReplenishment.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(requestReplenishment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 5. بارگذاری درخواست‌های تأمین کالا
      .addCase(fetchReplenishmentRequests.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchReplenishmentRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.replenishmentRequests = action.payload;
        state.error = null;
      })
      .addCase(fetchReplenishmentRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default inventorySlice.reducer;
