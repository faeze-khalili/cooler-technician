import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';
import notificationsReducer from "./slices/notificationsSlice"
import readinessReducer from "./slices/readinessSlice"
import ordersReducer from "./slices/ordersSlice"
import dashboardReducer from "./slices/dashboardSlice";  
import serviceAreaReducer from "./slices/serviceAreaSlice"
import authReducer from './auth/authSlice';
import availableDaysReducer  from './slices/availableDaysSlice';
import userDashboardReducer from "./slices/userDashboardSlice";
import deliveryReducer from "./delivery/deliverySlice";
import serviceRequestReducer from "./customer/serviceRequestSlice";
import requestReducer from "./customer/requestSlice"


const store = configureStore({
  reducer: {
    profile: profileReducer,
    notifications: notificationsReducer,
    readiness: readinessReducer,
    orders: ordersReducer,
    dashboard: dashboardReducer,
    serviceArea: serviceAreaReducer,
    auth: authReducer,
    availableDays: availableDaysReducer,
    userDashboard: userDashboardReducer,
    delivery: deliveryReducer,
    serviceRequest: serviceRequestReducer,
    request: requestReducer


  },
});

export default store;

