import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';
import notificationsReducer from "./slices/notificationsSlice"
import readinessReducer from "./slices/readinessSlice"
import dashboardReducer from "./slices/dashboardSlice";  
import serviceAreaReducer from "./slices/serviceAreaSlice"
import authReducer from './auth/authSlice';
import availableDaysReducer  from './slices/availableDaysSlice';
import userDashboardReducer from "./slices/userDashboardSlice";
import serviceRequestReducer from "./customer/serviceRequestSlice";
import requestReducer from "./customer/requestSlice"
import courierReducer from "./courier/courierSlice";
import uiReducer from "../components/delivery/uiSlice";
import qrScannerReducer from "./courier/qrScannerSlice";
import assignmentReducer from "./slices/assignmentSlice";
import technicianRequestReducer from "./slices/technicianRequestSlice";



const store = configureStore({
  reducer: {
    profile: profileReducer,
    notifications: notificationsReducer,
    readiness: readinessReducer,
    dashboard: dashboardReducer,
    serviceArea: serviceAreaReducer,
    auth: authReducer,
    availableDays: availableDaysReducer,
    userDashboard: userDashboardReducer,
    serviceRequest: serviceRequestReducer,
    request: requestReducer,
    courier: courierReducer,
    ui: uiReducer,
    qrScanner: qrScannerReducer,
    assignment: assignmentReducer,
    technicianRequests: technicianRequestReducer,

  },
});

export default store;

