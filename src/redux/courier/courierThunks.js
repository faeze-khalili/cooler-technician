// src/redux/courier/courierThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTodayOrders = createAsyncThunk(
  "courier/fetchTodayOrders",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/Courier/today-requests");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const fetchPastOrders = createAsyncThunk(
  "courier/fetchPastOrders",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/Courier/past-requests");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const fetchFutureOrders = createAsyncThunk(
  "courier/fetchFutureOrders",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/Courier/future-requests");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const getOrderById = createAsyncThunk(
  "courier/getOrderById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/Courier/request/${id}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const deliverRequest = createAsyncThunk(
  "courier/deliverRequest",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/Courier/deliver-request", payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const optimizeRoute = createAsyncThunk(
  "courier/optimizeRoute",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/Courier/optimize-route");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);
