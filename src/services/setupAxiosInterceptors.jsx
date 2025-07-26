import axios from 'axios';
import { toast } from 'react-toastify';
import NProgress from 'nprogress';
import './nprogress.css';

export const setupAxiosInterceptors = (navigate) => {
  axios.interceptors.request.use(
    (config) => {
      NProgress.start(); // شروع لودینگ بار
      return config;
    },
    (error) => {
      NProgress.done(); // قطع لودینگ بار موقع خطا
      return Promise.reject(error);
    }
  );

  axios.interceptors.response.use(
    (response) => {
      NProgress.done(); // قطع لودینگ بار بعد از جواب موفق
      return response;
    },
    (error) => {
      NProgress.done(); // قطع لودینگ بار موقع جواب خطا

      const status = error.response?.status;
      const serverMessage = error.response?.data?.message || null;
      const role = localStorage.getItem('role');

      const showToast = (defaultMessage) => {
        toast.error(serverMessage || defaultMessage);
      };

      if (status) {
        switch (status) {
          case 400:
            //showToast('درخواست نامعتبر بود.');
            break;
          case 401:
            //toast.warning(serverMessage || 'لطفاً دوباره وارد شوید.');
            switch (role) {
              case 'technician':
                navigate('/login-technician', { replace: true });
                break;
              case 'user':
                navigate('/login-customer', { replace: true });
                break;
              case 'delivery':
                navigate('/login-courier', { replace: true });
                break;
              default:
                navigate('/login-technician', { replace: true });
            }
            break;
          case 403:
            showToast('شما اجازه دسترسی ندارید.');
            navigate('/forbidden', { replace: true });
            break;
          case 404:
            showToast('صفحه پیدا نشد.');
            navigate('/not-found', { replace: true });
            break;
          case 429:
            showToast('تعداد درخواست زیاد فرستادید.');
            break;
          case 500:
            showToast('خطای سرور.');
            navigate('/server-error', { replace: true });
            break;
          default:
            showToast('یک خطای ناشناخته رخ داده است.');
        }
      } else {
        toast.error('اتصال به سرور برقرار نشد.');
      }

      return Promise.reject(error);
    }
  );
};
