import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../../services/apiClient";
import Container from "../container/Container";
import repairman from "../../assets/img/repairman.png"

const Login = () => {
  const [phone, setPhone] = useState("");
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post("/auth/send-otp", { phone });
      alert("کد OTP ارسال شد!");
      setTimer(120); // تایمر ۲ دقیقه‌ای
    } catch {
      alert("خطا در ارسال کد");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen">
      <Container>
        <div className="lg:border-complete-200 rounded-medium p-5 lg:p-8 flex flex-col items-center justify-center">
          <form
            onSubmit={handleSendOTP}
            className="bg-white p-6 rounded shadow-md w-full max-w-md flex flex-col items-center justify-center"
          >
            <img src={repairman} alt="Login Image" className="mb-6 w-32 h-32 object-cover rounded-full sm:w-48 sm:h-48 mx-auto" />
            <h2 className="text-xl font-bold mb-4">ورود همکاران</h2>
            <p className="text-gray-600 mb-4">
              لطفا شماره تلفن همراه خود را وارد کنید تا کد تایید برای شما ارسال گردد.
            </p>
            <input
              type="text"
              placeholder="شماره موبایل"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mb-3 p-2 border rounded"
              required
            />
            <button
              type="submit"
              className="bg-blue-500 text-white w-full py-2 rounded"
              disabled={loading || timer > 0}
            >
              {timer > 0 ? `صبر کنید ${timer} ثانیه` : "ارسال کد"}
            </button>
            <p className="text-gray-600 mt-4 pt-6">
              قبلا ثبت نام نکرده‌اید؟{" "}
              <a onClick={() => navigate("/register")} className="text-blue-500 hover:underline cursor-pointer">
                ثبت نام کنید
              </a>
            </p>
            <p className="text-gray-600 mt-4 pt-6">
            ثبت نام و ورود شما به معنای پذیرش  {" "}
              <a onClick={() => navigate("/register")} className="text-blue-500 hover:underline cursor-pointer">
شرایط و قوانین حریم خصوصی              </a> ما میباشد
            </p>
          </form>
        </div>
      </Container>
    </div>
  );
};

export default Login;
