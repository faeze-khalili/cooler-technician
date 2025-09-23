import { createAsyncThunk } from "@reduxjs/toolkit";
import Api, {
  API_BASE_URL,
  loginOrRegisterCusLog,
  loginOrRegisterTechLog,
  registerCusLog,
  registerTechLog,
} from "../../services/Api";
import { loginCourier as loginCourierApi } from "../../services/Api";

// نصاب - لاگین
export const loginTechnician = createAsyncThunk(
  "auth/loginTechnician",
  async ({ phone, otp }, thunkAPI) => {
    try {
      const data = await loginOrRegisterTechLog({ phone, otp });
      return {
        UserId: data.UserId,
        token: data.Token,
        fullName: data.fullName,
        phone,
        isActive: data.IsActive,
        needsApproval: data.NeedsApproval,
        message: data.Message,
        role: "technician",
      };
    } 
    //catch (err) {
    //   return thunkAPI.rejectWithValue(
    //     err.response?.data?.Message || err.message
    //   );
    // }
    catch (err) {
      const errorMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.Message || err.message || "خطا در ورود";

      return thunkAPI.rejectWithValue(errorMsg);
    }
  }
);

// مشتری - لاگین
export const loginCustomer = createAsyncThunk(
  "auth/loginCustomer",
  async ({ phone, otp }, thunkAPI) => {
    try {
      const data = await loginOrRegisterCusLog({ phone, otp });
      return {
        id: data.UserId,
        token: data.Token,
        fullName: data.FullName,
        phone,
        message: data.Message,
        role: "customer",
      };
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.Message || err.message
      );
    }
  }
);

export const loginCourier = createAsyncThunk(
  "auth/loginCourier",
  async ({ username, password }, thunkAPI) => {
    try {
      const response = await loginCourierApi({
        Username: username,
        Password: password,
      });
      console.log("جواب سرور", response);

      if (response.status === 200 && response.data) {
        return {
          id: response.data.CourierId,
          token: response.data.Token,
          fullName: response.data.FullName,
          phone: username,
          message: response.data.Message,
          isActive: response.data.IsActive,
          role: "delivery",
        };
      } else {
        return thunkAPI.rejectWithValue(
          response.data?.Message || "ورود ناموفق."
        );
      }
    } catch (err) {
      const errorMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.Message || err.message || "خطا در ورود";

      return thunkAPI.rejectWithValue(errorMsg);
    }
  }
);

// نصاب - ثبت‌نام
export const registerTechnician = createAsyncThunk(
  "auth/registerTechnician",
  async (formData, thunkAPI) => {
    try {
      const response = await registerTechLog(formData);
      return {
        id: response.TechnicianId,
        token: response.Token,
        fullName: formData.FullName,
        phone: formData.phone,
        isActive: response.IsActive,
        needsApproval: response.NeedsApproval,
        message: response.Message,
        role: "technician",
      };
      console.log("جواب سرور", response);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.Message || err.message
      );
    }
  }
);

// مشتری - ثبت‌نام
export const registerCustomer = createAsyncThunk(
  "auth/registerCustomer",
  async (formData, thunkAPI) => {
    try {
      const { phone, otp, name, nationalCode } = formData;
      console.log("📤 ارسال داده به API:2", { phone, otp, name, nationalCode });

      const response = await registerCusLog({ phone, otp, name, nationalCode });
      return {
        id: response.UserId,
        token: response.Token,
        FullName: response.FullName,
        fullName: name,
        phone: phone,
        role: "customer",
      };
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.Message || err.message
      );
    }
  }
);

// مهمان
// export const getGuestToken = createAsyncThunk(
//   "auth/getGuestToken",
//   async (_, thunkAPI) => {
//     try {
//       const res = await Api.post(`${API_BASE_URL}/Authentication/Authenticate`, {
//         UserName: "Admin",
//         Password: "",
//       });
//       return res.data;

//       Api.defaults.headers.Authorization = `Bearer ${res.data}`;

//     } catch (err) {
//       return thunkAPI.rejectWithValue(err.message);
//     }
//   }
// );

export const getGuestToken = createAsyncThunk(
  "auth/getGuestToken",
  async (_, thunkAPI) => {
    try {
      const res = await Api.post(
        `${API_BASE_URL}/Authentication/Authenticate`,
        {
          UserName: "Admin",
          Password: "",
        }
      );

      console.log("📦 پاسخ از سرور مهمان:", res.data);
      if (res.data) {
        document.cookie = `accessToken=${res.data}; path=/; secure; samesite=strict`;
        return {
          role: "guest",
        };
      }
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
