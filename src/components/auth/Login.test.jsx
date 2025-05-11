// src/components/auth/Login.test.jsx

import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "./Login";
import { vi } from "vitest";

vi.mock("../../services/Api", () => ({
  sendOtpTech: vi.fn(() => Promise.resolve({ data: { UserExist: true } })),
}));

describe("Login Component", () => {
  it("renders login form correctly", () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    expect(screen.getByText("ورود به حساب کاربری نصابان")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("شماره موبایل")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /ارسال کد تأیید/i })).toBeInTheDocument();
  });

  it("shows error if phone number is invalid", async () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /ارسال کد تأیید/i }));

    expect(await screen.findByText(/شماره موبایل الزامی است/)).toBeInTheDocument();
  });

  it("submits the form with valid data", async () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    const phoneInput = screen.getByPlaceholderText("شماره موبایل");
    fireEvent.change(phoneInput, { target: { value: "09123456789" } });

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    const button = screen.getByRole("button", { name: /ارسال کد تأیید/i });
    fireEvent.click(button);

    expect(await screen.findByText(/ارسال مجدد/i)).toBeInTheDocument();
  });
});
