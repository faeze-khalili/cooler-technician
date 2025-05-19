// src/components/auth/Login.test.jsx

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "./Login";
import { vi } from "vitest";

// ✅ Mock API call
vi.mock("../../services/Api", () => ({
  sendOtpTech: vi.fn(() => Promise.resolve({ data: { UserExist: true } })),
}));

describe("Login Component", () => {
  const setup = () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
  };

  it("renders login form correctly", () => {
    setup();

    expect(screen.getByText("ورود به حساب کاربری نصابان")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("شماره موبایل")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /ارسال کد تأیید/i })).toBeInTheDocument();
  });

  it("shows error if phone number is empty", async () => {
    setup();

    fireEvent.click(screen.getByRole("button", { name: /ارسال کد تأیید/i }));

    screen.debug(); // 👀 ببینیم چی توی DOM هست

    expect(await screen.findByText(/شماره موبایل الزامی است/i)).toBeInTheDocument();
  });

  it("submits the form with valid phone number", async () => {
    setup();

    const phoneInput = screen.getByPlaceholderText("شماره موبایل");
    fireEvent.change(phoneInput, { target: { value: "09123456789" } });

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    const button = screen.getByRole("button", { name: /ارسال کد تأیید/i });
    fireEvent.click(button);

    // صبر کن تا کامپوننت رفرش شه یا متن تغییر کنه
    await waitFor(() => {
      expect(screen.getByText(/ارسال مجدد/i)).toBeInTheDocument();
    });
  });
});
