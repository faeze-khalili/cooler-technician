import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import OTPVerify from './OTPVerify';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Correctly create the mock store with thunk middleware
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('OTPVerify Component with Vitest', () => {
  let store;

  beforeEach(() => {
    store = mockStore({ /* initial state if needed */ });
    vi.restoreAllMocks();
  });

  it('renders input fields and a submit button', () => {
    render(
      <Provider store={store}>
        <OTPVerify />
      </Provider>
    );
    expect(screen.getByRole('button')).toBeInTheDocument();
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
      fireEvent.change(input, { target: { value: String(index + 1) } });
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

    vi.advanceTimersByTime(180000);

    const resendButton = await screen.findByRole('button', { name: /ارسال مجدد کد/i });
    fireEvent.click(resendButton);

    await waitFor(() => {
      expect(api.sendOtpTech).toHaveBeenCalledWith(phone);
      expect(toast.success).toHaveBeenCalledWith('کد ارسال شد');
    });

    vi.useRealTimers();
  });
});
