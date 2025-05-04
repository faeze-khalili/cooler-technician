import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';
import notificationsReducer from "./slices/notificationsSlice"
import readinessReducer from "./slices/readinessSlice"
import ordersReducer from "./slices/ordersSlice"
import dashboardReducer from "./slices/dashboardSlice";  
import serviceAreaReducer from "./slices/serviceAreaSlice"
import inventoryReducer from "./slices/inventorySlice"
import authReducer from './auth/authSlice';
import availableDaysReducer  from './slices/availableDaysSlice';
import userDashboardReducer from "./slices/userDashboardSlice";
import deliveryReducer from "./delivery/deliverySlice"


const store = configureStore({
  reducer: {
    profile: profileReducer,
    notifications: notificationsReducer,
    readiness: readinessReducer,
    orders: ordersReducer,
    dashboard: dashboardReducer,
    serviceArea: serviceAreaReducer,
    inventory: inventoryReducer,
    auth: authReducer,
    availableDays: availableDaysReducer,
    userDashboard: userDashboardReducer,
    delivery: deliveryReducer,

  },
});

export default store;

