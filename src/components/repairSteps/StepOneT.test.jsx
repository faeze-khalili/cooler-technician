import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import StepOneT from "./StepOneT";
import { Provider } from "react-redux";
import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 🧪 Mock sendOtp API
vi.mock("../../../services/Api", async () => {
  const actual = await vi.importActual("../../../services/Api");
  return {
    ...actual,
    sendOtp: vi.fn(() => Promise.resolve({ data: { Message: "کد ارسال شد" } })),
  };
});

// ✅ Mock registerCustomer Thunk
const registerCustomer = createAsyncThunk("auth/registerCustomer", async () => {
  throw new Error("Wrong OTP");
});

// ✅ ساختن auth slice واقعی برای store
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerCustomer.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(registerCustomer.rejected, (state, action) => {
        state.error = "کد نادرست";
      });
  },
});

// ⚠️ Mock utils
vi.mock("../../utils/authUtils", () => ({
  getTokenAuthInfo: () => ({ token: "", name: "guest" }),
}));

const mockStore = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
});

const setup = () => {
  const onNext = vi.fn();
  const updateFormData = vi.fn();
  render(
    <Provider store={mockStore}>
      <StepOneT
        onNext={onNext}
        formData={{ fullName: "علی رضایی", phone: "09123456789" }}
        updateFormData={updateFormData}
      />
    </Provider>
  );
  return { onNext, updateFormData };
};

describe("StepOneT - OTP Flow", () => {
  it("✅ ارسال موفق OTP", async () => {
    setup();
    fireEvent.click(screen.getByText("ارسال کد"));

    const timerText = await screen.findByText(
      (text) => text.includes("زمان باقی‌مانده")
    );
    expect(timerText).toBeInTheDocument();
  });

  it("❌ ورود کد اشتباه ۵ بار و مشاهده خطا", async () => {
    setup();
    fireEvent.click(screen.getByText("ارسال کد"));

    await screen.findByText((text) => text.includes("زمان باقی‌مانده"));

    const simulateOtpEntry = async () => {
      const inputs = screen.getAllByRole("textbox");
      for (let i = 0; i < inputs.length; i++) {
        fireEvent.change(inputs[i], { target: { value: "1" } });
      }
      await screen.findByText(/کد نادرست/);
    };

    for (let i = 0; i < 5; i++) {
      await simulateOtpEntry();
    }

    await screen.findByText(/تلاش بیش از حد/);
    await screen.findByText("ارسال مجدد کد");
  });

  it("🕒 تایمر باید بعد از ارسال OTP ظاهر شود", async () => {
    setup();
    fireEvent.click(screen.getByText("ارسال کد"));

    const timerText = await screen.findByText(
      (text) => text.includes("زمان باقی‌مانده")
    );
    expect(timerText).toBeInTheDocument();
  });

  it("🔁 ارسال مجدد OTP بعد از محدودیت", async () => {
    setup();
    fireEvent.click(screen.getByText("ارسال کد"));

    await screen.findByText((text) => text.includes("زمان باقی‌مانده"));

    const inputs = screen.getAllByRole("textbox");
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < inputs.length; j++) {
        fireEvent.change(inputs[j], { target: { value: "1" } });
      }
      await screen.findByText(/کد نادرست/);
    }

    fireEvent.click(screen.getByText("ارسال مجدد کد"));
    await screen.findByText(/کد ارسال شد/);
  });

  it("✔️ ورود صحیح کد و رفتن به مرحله بعد", async () => {
    const { onNext } = setup();
  
    fireEvent.click(screen.getByText("ارسال کد"));
  
    // 🔎 لاگ و بررسی وجود تایمر به روش مطمئن
    await waitFor(() => {
      const timerNode = document.querySelector("p");
      if (!timerNode || !timerNode.textContent.includes("زمان باقی‌مانده")) {
        throw new Error("❌ عنصر تایمر پیدا نشد یا متن مناسب نداشت");
      }
    });
  
    const inputs = screen.getAllByRole("textbox");
    for (let i = 0; i < inputs.length; i++) {
      fireEvent.change(inputs[i], { target: { value: "2" } });
    }
  
    await waitFor(() => {
      expect(onNext).toHaveBeenCalled();
    });
  });
  
});
