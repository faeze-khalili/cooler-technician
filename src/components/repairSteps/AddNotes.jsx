import React, { useState,useEffect } from "react";
import Button from "../button/ButtonCom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";


// ساختن schema اعتبارسنجی با yup
const schema = yup.object({
  notes: yup
    .string()
    .max(500, "توضیحات نباید بیشتر از 500 کاراکتر باشد.")
    // .required("توضیحات الزامی است."),
}).required();

const AddNotes = ({ onNext, onPrevious, formData, updateFormData }) => {
  // استفاده از useForm با yupResolver
  const { handleSubmit, register, formState: { errors } } = useForm({

    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (errors.notes?.message) {
      // toast.error(errors.notes.message);
      showToastOnce(errors.notes.message, "error", TOAST_IDS.ERROR);
    }
  }, [errors.notes]);

  const [notes, setNotes] = useState(formData?.Notes || "");

  const onSubmit = () => {
    console.log("🚀 sending notes to next step:", notes);
    updateFormData({
      ...formData,
      Notes: notes, // ذخیره توضیحات در کانتکست
    });
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-blue-900 text-lg mb-4">
          آیا نیاز به توضیحات بیشتر دارید؟
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          اگر نیاز به توضیحات بیشتر دارید، لطفاً آن را در کادر زیر وارد کنید.
        </p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <textarea
            {...register("notes")}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="4"
            className={`w-full p-2 border ${errors.notes ? "border-red-500" : "border-primary-blue"} rounded-md`}
            placeholder="توضیحات خود را اینجا وارد کنید..."
          />
          {/* {errors.notes && (
            <p className="text-red-500 text-sm mt-2">{errors.notes.message}</p>
          )} */}
        </form>
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          className="rounded w-full"
        >
          مرحله بعدی <FaArrowLeft />
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default AddNotes;
