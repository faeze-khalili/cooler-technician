import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';
import notificationsReducer from "./slices/notificationsSlice"
import readinessReducer from "./slices/readinessSlice"
import ordersReducer from "./slices/ordersSlice"
import dashboardReducer from "./slices/dashboardSlice";  
import serviceAreaReducer from "./slices/serviceAreaSlice"
import inventoryReducer from "./slices/inventorySlice"


const store = configureStore({
  reducer: {
    profile: profileReducer,
    notifications: notificationsReducer,
    readiness: readinessReducer,
    orders: ordersReducer,
    dashboard: dashboardReducer,
    serviceArea: serviceAreaReducer,
    inventory: inventoryReducer,


  },
});

export default store;

