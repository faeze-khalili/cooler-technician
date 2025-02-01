import express from 'express';  // تغییر به import
import jsonServer from 'json-server'; // تغییر به import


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
