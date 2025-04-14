export const initializeDashboard = (token) => {
    return async (dispatch, getState) => {
      // گرفتن داده‌های اولیه از اسلایس‌های مختلف
      const { orders } = getState().orders; // داده‌های سفارشات
      const { notifications } = getState().notifications; // داده‌های نوتیفیکیشن‌ها
      const { isReady } = getState().readiness; // وضعیت آمادگی
  
      // ارسال داده‌ها به اکشن
      dispatch({
        type: 'INITIALIZE_DASHBOARD',
        payload: {
          orders,
          notifications,
          isReady
        }
      });
    };
  };
  