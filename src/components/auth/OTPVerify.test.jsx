import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import OTPVerify from './OTPVerify';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// 🔧 MOCKS
import * as authThunks from '../../redux/auth/authThunks'; // مسیر صحیح به فایل loginTechnician
import * as api from '../../services/Api';
import { toast } from 'react-toastify';

vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn()
  }
}));

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('OTPVerify Component with Vitest', () => {
  let store;
  const phone = '09123456789';
  const onSuccess = vi.fn();

  beforeEach(() => {
    store = mockStore({});
    vi.restoreAllMocks();
  });

  it('renders input fields and a submit button', () => {
    render(
      <Provider store={store}>
        <OTPVerify phone={phone} onSuccess={onSuccess} />
      </Provider>
    );

    expect(screen.getByRole('button', { name: /تأیید و ورود/i })).toBeInTheDocument();
    expect(screen.getAllByRole('textbox').length).toBeGreaterThan(0);
  });

  it('submits correct OTP and calls onSuccess', async () => {
    vi.spyOn(authThunks, 'loginTechnician').mockReturnValue(() => Promise.resolve());

    render(
      <Provider store={store}>
        <OTPVerify phone={phone} onSuccess={onSuccess} />
      </Provider>
    );

    const inputs = screen.getAllByRole('textbox');
    inputs.forEach((input, index) => {
      fireEvent.change(input, { target: { value: String(index + 1) } }); // e.g. 1,2,3,4,5
    });

    fireEvent.click(screen.getByRole('button', { name: /تأیید و ورود/i }));

    await waitFor(() => {
      expect(authThunks.loginTechnician).toHaveBeenCalledWith({ phone, otp: '12345' });
      expect(toast.success).toHaveBeenCalled();
      expect(onSuccess).toHaveBeenCalled();
    });
  });

  it('shows error when OTP is incorrect', async () => {
    vi.spyOn(authThunks, 'loginTechnician').mockReturnValue(() => Promise.reject({
      response: { data: { message: 'کد نادرست است.' } }
    }));

    render(
      <Provider store={store}>
        <OTPVerify phone={phone} onSuccess={onSuccess} />
      </Provider>
    );

    const inputs = screen.getAllByRole('textbox');
    inputs.forEach((input, index) => {
      fireEvent.change(input, { target: { value: String(index + 1) } });
    });

    fireEvent.click(screen.getByRole('button', { name: /تأیید و ورود/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('کد نادرست است.');
    });
  });

  it('resends OTP when timer hits zero', async () => {
    vi.useFakeTimers();
    vi.spyOn(api, 'sendOtpTech').mockResolvedValue({ data: { Message: 'کد ارسال شد' } });

    render(
      <Provider store={store}>
        <OTPVerify phone={phone} onSuccess={onSuccess} />
      </Provider>
    );

    vi.advanceTimersByTime(180000); // 3 دقیقه

    const resendButton = await screen.findByRole('button', { name: /ارسال مجدد کد/i });
    fireEvent.click(resendButton);

    await waitFor(() => {
      expect(api.sendOtpTech).toHaveBeenCalledWith(phone);
      expect(toast.success).toHaveBeenCalledWith('کد ارسال شد');
    });

    vi.useRealTimers();
  });
});
