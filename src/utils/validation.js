export const validatePhone = (value) => {
    const phoneRegex = /^09\d{9}$/;
    return phoneRegex.test(value) || "شماره تلفن باید 11 رقم و با 09 شروع شود.";
  };
  