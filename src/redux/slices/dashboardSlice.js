// redux/slices/dashboardSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
  notifications: [],
  isReady: false,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    initializeDashboard: (state, action) => {
      state.orders = action.payload.orders;
      state.notifications = action.payload.notifications;
      state.isReady = action.payload.isReady;
    },
   
  },
});

export const { initializeDashboard } = dashboardSlice.actions;

export default dashboardSlice.reducer;
