
import React, { useState } from "react";
import DatePicker, { Calendar } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"; // تقویم شمسی
import persian_fa from "react-date-object/locales/persian_fa"; // زبان فارسی
import { IoCalendarOutline } from "react-icons/io5"; // آیکن تقویم

const BirthDatePicker = ({ onDateChange }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    onDateChange(date?.format("YYYY/MM/DD"));
  };

  return (
    <div className="p-4">
      <p className="text-[#2885b9] text-lg mb-2">تاریخ تولد:</p>
      <DatePicker
        value={selectedDate}
        onChange={handleDateChange}
        calendar={persian}
        locale={persian_fa}
        minDate="1330/01/01" // حداقل تاریخ شمسی
        maxDate="1385/12/29" // حداکثر تاریخ شمسی
        format="YYYY/MM/DD" // فرمت تاریخ خروجی
        className="border border-gray-300 rounded-md p-2"
        render={(value, openCalendar) => (
          <div
            className="flex items-center border border-gray-300 rounded-md px-3 py-2 cursor-pointer"
            onClick={openCalendar}
          >
            <input
              type="text"
              value={value}
              readOnly
              className="w-full focus:outline-none bg-transparent"
            />
            <IoCalendarOutline className="text-gray-500 text-xl ml-2" />
          </div>
        )}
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
