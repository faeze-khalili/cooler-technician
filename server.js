import express from 'express';  // تغییر به import
import jsonServer from 'json-server'; // تغییر به import
const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173", // فرانت‌اند
    credentials: true, // ارسال کوکی‌ها
  })
);

const cors = require("cors");
const express = require("express");
const app = express();

app.use(cors({
  origin: "http://localhost:5173", // اجازه درخواست از این دامنه
  credentials: true, // ارسال کوکی و هدرهای احراز هویت
  methods: "GET,POST,PUT,DELETE", // متدهای مجاز
  allowedHeaders: "Content-Type,Authorization"
}));

app.listen(8000, () => console.log("Server is running on port 8000"));


const server = express();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// مسیر جدید برای ارسال OTP
server.post('/api/send-otp', (req, res) => {
  const { phone } = req.body;
  if (phone) {
    const otp = '123456';
    res.status(200).json({ success: true, otp });
  } else {
    res.status(400).json({ success: false, message: 'شماره تلفن وارد نشده است' });
  }
});

// اضافه کردن مسیرهای اصلی
server.use('/api', router);
server.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});
