import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from '../../services/Api';
import Api from '../../services/Api';

// 📦 سفارشات امروز
export const fetchTodayOrders = createAsyncThunk(
  "courier/fetchTodayOrders",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const res = await Api.get(`${API_BASE_URL}/Courier/today-requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return {
        items: res.data.Items || res.data,
        totalCount: res.data.TotalCount || res.data.length || 0,
      };
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در دریافت سفارشات امروز");
    }
  }
);

// ⏮ سفارشات گذشته
export const fetchPastOrders = createAsyncThunk(
  "courier/fetchPastOrders",
  async ({ page = 1, pageSize = 10 }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const res = await Api.get(`${API_BASE_URL}/Courier/past-requests`, {
        params: { page, pageSize },
        headers: { Authorization: `Bearer ${token}` },
      });

      return {
        items: res.data.Items,
        totalCount: res.data.TotalCount,
      };
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در دریافت سفارشات گذشته");
    }
  }
);

// ⏭ سفارشات آینده
export const fetchFutureOrders = createAsyncThunk(
  "courier/fetchFutureOrders",
  async ({ page = 1, pageSize = 10 }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const res = await Api.get(`${API_BASE_URL}/Courier/future-requests`, {
        params: { page, pageSize },
        headers: { Authorization: `Bearer ${token}` },
      });

      return {
        items: res.data.Items || res.data,
        totalCount: res.data.TotalCount || 0,
      };
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در دریافت سفارشات آینده");
    }
  }
);

// 📄 دریافت سفارش خاص
export const getOrderById = createAsyncThunk(
  "courier/getOrderById",
  async (id, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const res = await Api.get(`${API_BASE_URL}/Courier/request/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "خطا در دریافت سفارش");
    }
  }
);

// ✅ ثبت تحویل
export const deliverRequest = createAsyncThunk(
  "courier/deliverRequest",
  async (payload, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const res = await Api.post(`${API_BASE_URL}/Courier/deliver-request`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.data?.Success) {
        // اگر API خودش خطا برگردوند ولی status 200 بود
        return rejectWithValue(res.data?.Message || "تحویل ناموفق بود");
      }

      return res.data;
    } catch (err) {
      const serverMessage =
        err?.response?.data ||
        err?.Message ||
        "خطا در ثبت تحویل";
      return rejectWithValue(serverMessage);
    }
  }
);



// 🧭 بهینه‌سازی مسیر
export const optimizeRoute = createAsyncThunk(
  'courier/optimizeRoute',
  async (manualLocation, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const token = state.auth.token;
      const orders = state.courier.today;
      const RequestIds = orders.map((o) => o.Id);

      let coords;

      // اگر موقعیت دستی ارسال شده، از همان استفاده کن
      if (manualLocation && manualLocation.lat && manualLocation.lng) {
        coords = {
          lat: manualLocation.lat,
          lng: manualLocation.lng,
          source: "manual",
        };
        console.log('Using manual location:', coords);
      } else {
        // اگر موقعیت دستی نداریم، سعی کن از GPS استفاده کنی
        try {
          const pos = await new Promise((resolve, reject) =>
            navigator.geolocation.getCurrentPosition(resolve, reject, { 
              timeout: 5000,
              enableHighAccuracy: true 
            })
          );
          coords = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            source: "geolocation",
          };
        } catch (gpsError) {
          console.log('GPS failed in thunk:', gpsError);
          // اگر GPS هم کار نکرد، از IP استفاده کن
          try {
            const res = await fetch("https://ipapi.co/json/");
            const data = await res.json();
            if (!data.latitude || !data.longitude) throw new Error("Invalid IP location");
            coords = {
              lat: data.latitude,
              lng: data.longitude,
              source: "ip",
            };
          } catch (ipError) {
            console.log('IP location also failed:', ipError);
            return rejectWithValue("❌ خطا در دریافت موقعیت مکانی. لطفاً موقعیت خود را دستی انتخاب کنید.");
          }
        }
      }

      const payload = {
        CurrentLatitude: coords.lat,
        CurrentLongitude: coords.lng,
        RequestIds,
      };

      console.log('Sending payload to backend:', payload);

      const res = await Api.post(`${API_BASE_URL}/Courier/optimize-route`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data.OptimizedRequests || [];
    } catch (err) {
      const message =
        err.code === 1
          ? "❌ دسترسی به موقعیت مکانی رد شد"
          : err.response?.data?.Message ||
            err.response?.data?.message ||
            err.message ||
            "❌ خطا در بهینه‌سازی مسیر";
      return rejectWithValue(message);
    }
  }
);


// ❌ ثبت مشتری ناموجود
export const markCustomerNotPresent = createAsyncThunk(
  "courier/markCustomerNotPresent",
  async ({ RequestId, Notes }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const res = await Api.post(`${API_BASE_URL}/Courier/customer-not-present`, {
        RequestId,
        Notes,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.data?.Success) {
        return rejectWithValue(res.data?.Message || "خطا در ثبت مشتری ناموجود");
      }

      return res.data;
    } catch (err) {
      const message =
        err.response?.data?.Message ||
        err.response?.data?.message ||
        err.message ||
        "خطای شبکه در ثبت مشتری ناموجود";
      return rejectWithValue(message);
    }
  }
);
