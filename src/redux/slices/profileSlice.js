import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_BASE_URL } from '../../services/Api';
import Api from '../../services/Api';


export const fetchTechnicianProfile = createAsyncThunk(
    'profile/fetchProfile',
    async (token, thunkAPI) => {
      try {
        Api.defaults.headers.Authorization = `Bearer ${token}`;
        const response = await Api.get(
        `${API_BASE_URL}/Technician/profile`
        );
        
        // لاگ کردن داده‌های دریافتی از سرور
        console.log('Data received from server:', response.data);
  
        return response.data;
      } catch (error) {
        console.error('Error fetching technician profile:', error);
        throw error;
      }
    }
  );
  

export const updateTechnician = createAsyncThunk(
    "profile/updateTechnician",
    async (data, thunkAPI) => {
      try {
        const response = await Api.put(`${API_BASE_URL}/Technician/profile`, data);
        console.log('Data sent to server:', response.data); 
        return response.data;
      } catch (err) {
        const errorMsg = err.response?.data?.message || "خطا در بروزرسانی اطلاعات";
        return thunkAPI.rejectWithValue(errorMsg);
      }      
    
    }
  )




  const profileSlice = createSlice({
    name: 'profile',
    initialState: {
      data: null,
      loading: false,
      error: null,
      updateStatus: null,
    },
    reducers: {
      clearUpdateStatus: (state) => {
        state.updateStatus = null;
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(fetchTechnicianProfile.pending, (state) => {
          console.log('Fetching technician profile...');  // لاگ کردن قبل از درخواست
          state.loading = true;
          state.error = null;
        })
        .addCase(fetchTechnicianProfile.fulfilled, (state, action) => {
          console.log('Technician profile fetched successfully:', action.payload); // لاگ کردن پاسخ سرور
          state.data = action.payload;
          state.loading = false;
        })
        .addCase(fetchTechnicianProfile.rejected, (state, action) => {
          const message = action.error?.message || "خطا در دریافت پروفایل";
          console.error("Error fetching technician profile:", message);
          state.error = message;
          state.loading = false;
        })
        
        .addCase(updateTechnician.fulfilled, (state, action) => {
          console.log('Technician profile updated:', action.payload);  // لاگ کردن اطلاعات بروزرسانی شده
          state.data = action.payload;
          state.updateStatus = "success";
        })
        .addCase(updateTechnician.rejected, (state) => {
          console.error('Error updating technician profile');  // لاگ کردن ارور بروزرسانی
          state.updateStatus = "error";
        });
    },
  });
  

export const { clearUpdateStatus } = profileSlice.actions;


export default profileSlice.reducer;
