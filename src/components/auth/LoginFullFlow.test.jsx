// src/components/auth/LoginFullFlow.test.jsx

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";
import Login from "./Login";
import { vi, describe, it, beforeEach, expect } from "vitest";

import * as api from "../../services/Api";
import * as authThunks from "../../redux/auth/authThunks";
import { toast } from "react-toastify";

// درست کردن store با middleware صحیح
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const store = mockStore({});

// mock کردن toast
vi.mock("react-toastify", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("Login full flow (Login + OTPVerify)", () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.restoreAllMocks();

    // Mock کردن useNavigate برای شبیه‌سازی ریدایرکت
    vi.mock("react-router-dom", async () => {
      const actual = await vi.importActual("react-router-dom");
      return {
        ...actual,
        useNavigate: () => mockNavigate,
      };
    });
  });

  it("completes login flow successfully", async () => {
    // Mock ارسال OTP موفق
    vi.spyOn(api, "sendOtpTech").mockResolvedValue({ data: { UserExist: true } });

    // Mock لاگین موفق
    vi.spyOn(authThunks, "loginTechnician").mockReturnValue(() => Promise.resolve());

    render(
      <Provider store={store}>
        <BrowserRouter>
          <Login />
        </BrowserRouter>
      </Provider>
    );

    // وارد کردن شماره
    fireEvent.change(screen.getByPlaceholderText("شماره موبایل"), {
      target: { value: "09123456789" },
    });

    // تیک قوانین
    fireEvent.click(screen.getByRole("checkbox"));

    // کلیک روی "ارسال کد تأیید"
    fireEvent.click(screen.getByRole("button", { name: /ارسال کد تأیید/i }));

    // وارد کردن OTP
    const otpInputs = await screen.findAllByRole("textbox");
    otpInputs.forEach((input, index) => {
      fireEvent.change(input, { target: { value: String(index + 1) } }); // "1", "2", "3", ...
    });

    // کلیک روی "تأیید و ورود"
    fireEvent.click(screen.getByRole("button", { name: /تأیید و ورود/i }));

    // انتظار برای موفقیت و ریدایرکت
    await waitFor(() => {
      expect(authThunks.loginTechnician).toHaveBeenCalledWith({
        phone: "09123456789",
        otp: "12345",
      });
      expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
      expect(toast.success).toHaveBeenCalled();
    });
  });
});
