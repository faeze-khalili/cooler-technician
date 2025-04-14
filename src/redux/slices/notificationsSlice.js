


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from '../../services/Api';

// درخواست دریافت اعلان‌ها از سرور
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (token, thunkAPI) => {
    try {
      Api.defaults.headers.Authorization = `Bearer ${token}`;
      const response = await Api.get('/notifications');
      console.log('Notifications fetched:', response.data); // لاگ کردن داده‌های دریافتی
      return response.data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return thunkAPI.rejectWithValue('خطا در دریافت اعلان‌ها');
    }
  }
);

// ایجاد داده‌های فیک برای ناتیفیکیشن‌ها
const fakeNotifications = [
  { id: 1, type: "success", message: "عملیات با موفقیت انجام شد!" },
  { id: 2, type: "info", message: "لطفاً به پنل کاربری خود مراجعه کنید." },
  { id: 3, type: "warning", message: "خطای غیرمنتظره رخ داده است." },
];



const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    notifications: [],
    seenNotifications: [],
    loading: false,
    error: null,
  },
  reducers: {
    markAsSeen: (state, action) => {
      const notificationId = action.payload;
      const notification = state.notifications.find(
        (notif) => notif.id === notificationId
      );
      if (notification) {
        state.seenNotifications.push(notification);
        state.notifications = state.notifications.filter(
          (notif) => notif.id !== notificationId
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload;
        state.loading = false;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { markAsSeen } = notificationsSlice.actions;

export default notificationsSlice.reducer;
