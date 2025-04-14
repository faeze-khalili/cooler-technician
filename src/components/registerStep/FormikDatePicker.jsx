import React from "react";
import { useField, useFormikContext } from "formik";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { IoCalendarOutline } from "react-icons/io5";
import DateObject from "react-date-object";

const FormikDatePicker = ({ name, label }) => {
  const { setFieldValue } = useFormikContext();
  const [field, meta] = useField(name);

  const handleChange = (date) => {
    if (date) {
      const iso = date.convert().toDate().toISOString();
      setFieldValue(name, iso); // تبدیل به رشته استاندارد
    } else {
      setFieldValue(name, null);
    }
  };

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-gray-700 text-sm font-bold mb-1">
          {label}
        </label>
      )}
      <DatePicker
        value={
          field.value
            ? new DateObject({ date: field.value, calendar: persian })
            : null
        }
        onChange={handleChange}
        calendar={persian}
        locale={persian_fa}
        minDate="1330/01/01"
        maxDate="1385/12/29"
        format="YYYY/MM/DD"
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
      {meta.touched && meta.error ? (
        <div className="text-red-500 text-sm mt-1">{meta.error}</div>
      ) : null}
    </div>
  );
};

export default FormikDatePicker;
