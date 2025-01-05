import axios from "axios";

const apiCities = axios.create({
  baseURL: "http://localhost:8000", // مسیر پایه برای API‌ها
  withCredentials: true, // ارسال کوکی‌ها
});

export async function getApiCities() {
    const{data} = await apiCities("/cities");
    return data;
};