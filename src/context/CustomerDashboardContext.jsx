import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const CustomerDashboardContext = createContext();

export const CustomerDashboardProvider = ({ children }) => {
  const [orderStatus, setOrderStatus] = useState("در حال بررسی");
  const [orderDetails, setOrderDetails] = useState(null);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        // ✅ حالت تولید - دریافت اطلاعات از API
        if (process.env.NODE_ENV === "production") {
          const response = await axios.get("/api/user/info");
          setUserDetails(response.data);
        } else {
          // ✅ حالت توسعه - استفاده از داده‌های استاتیک
          setUserDetails({
            fullName: "علی احمدی",
            email: "ali@example.com",
            phoneNumber: "09123456789",
            address: "تهران، خیابان ولیعصر، پلاک 20",
            joinDate: "1402/01/15",
          });
          setOrderDetails({
            fullName: "علی احمدی",
            phoneNumber: "09123456789",
            address: "تهران، خیابان ولیعصر، پلاک 20",
            paymentStatus: "پرداخت شده",
            productType: "کولر 7000",
            quantity: 2,
            technician: {
              name: "رضا نصیری",
              phoneNumber: "09112223344",
              image: "/images/technician.jpg",
              idCard: "/images/id_card.jpg",
              timeSlot: "10 صبح الی 12 ظهر",
            },
          });
        }
      } catch (error) {
        console.error("خطا در دریافت اطلاعات کاربر:", error);
      }
    };
    fetchUserDetails();
  }, []);

  return (
    <CustomerDashboardContext.Provider value={{ orderDetails, orderStatus, userDetails }}>
      {children}
    </CustomerDashboardContext.Provider>
  );
};

export const useCustomerDashboard = () => useContext(CustomerDashboardContext);
