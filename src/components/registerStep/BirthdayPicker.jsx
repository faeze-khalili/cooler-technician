// import React, { useState } from "react";
// import { DateBox } from "devextreme-react/date-box"; // کامپوننت تقویم
// import moment from "jalali-moment"; // تبدیل تاریخ شمسی

// const BirthDatePicker = ({ onDateChange }) => {
//   const [selectedDate, setSelectedDate] = useState(null);

//   // حداقل و حداکثر تاریخ‌ها
//   const minDate = moment("1330/01/01", "jYYYY/jMM/jDD").toDate(); // تبدیل به میلادی
//   const maxDate = moment("1385/12/29", "jYYYY/jMM/jDD").toDate(); // تبدیل به میلادی

//   // مدیریت تغییر تاریخ
//   const handleDateChange = (e) => {
//     const miladiDate = e.value; // تاریخ میلادی
//     const jalaliDate = moment(miladiDate).format("jYYYY/jMM/jDD"); // تبدیل به شمسی

//     setSelectedDate(miladiDate); // ذخیره تاریخ انتخاب شده
//     onDateChange(jalaliDate); // ارسال تاریخ شمسی به والد
//   };

//   return (
//     <div className="p-4">
//       <h3 className="text-gray-700 text-lg mb-2">تاریخ تولد:</h3>
//       <DateBox
//         type="date"
//         value={selectedDate}
//         onValueChanged={handleDateChange}
//         min={minDate} // حداقل تاریخ
//         max={maxDate} // حداکثر تاریخ
//         displayFormat="yyyy/MM/dd" // نمایش تاریخ میلادی (می‌توان سفارشی کرد)
//         calendarOptions={{
//           firstDayOfWeek: 6, // شروع هفته از شنبه
//         }}
//       />
//       {selectedDate && (
//         <p className="mt-4 text-gray-600">
//           تاریخ شمسی انتخاب‌شده:{" "}
//           <strong>{moment(selectedDate).format("jYYYY/jMM/jDD")}</strong>
//         </p>
//       )}
//     </div>
//   );
// };

// export default BirthDatePicker;
import React, { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"; // تقویم شمسی
import persian_fa from "react-date-object/locales/persian_fa"; // زبان فارسی

const BirthDatePicker = ({ onDateChange }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    onDateChange(date?.format("YYYY/MM/DD"));
  };

  return (
    <div className="p-4">
      <h3 className="text-gray-700 text-lg mb-2">تاریخ تولد:</h3>
      <DatePicker
        value={selectedDate}
        onChange={handleDateChange}
        calendar={persian}
        locale={persian_fa}
        minDate="1330/01/01" // حداقل تاریخ شمسی
        maxDate="1385/12/29" // حداکثر تاریخ شمسی
        format="YYYY/MM/DD" // فرمت تاریخ خروجی
        className="border border-gray-300 rounded-md p-2"
      />
      {selectedDate && (
        <p className="mt-4 text-gray-600">
          تاریخ انتخاب‌شده:{" "}
          <strong>{selectedDate?.format("YYYY/MM/DD")}</strong>
        </p>
      )}
    </div>
  );
};

export default BirthDatePicker;
