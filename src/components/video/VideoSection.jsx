import React from "react";
import ModernVideoPlayer from "./ModernVideoPlayer";
import Container from "../container/Container";

const VideoSection = () => {
  return (
    <div className="w-full p-0">
      <div
        className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
        data-aos="fade-up"
      >
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center my-4 gap-10">
            <div className="w-full md:w-1/2" data-aos="fade-up">
              <span className="font-custom text-right text-secondary mb-8 border-b border-secondary border-opacity-50 inline-block">
                معرفی پروژه{" "}
              </span>
              <h3 className="text-3xl font-bold text-blue-900 text-right">
                چرا باید طرح ایکول را انتخاب کنیم؟
              </h3>
              <p className="mt-4 text-gray-700 leading-relaxed text-justify">
                در طرح تعویض ایکول بدون نیاز به خرید کولر جدید، به راحتی
                می‌توانید با پرداخت کمترین هزینه موتور قدیمی و پرمصرف کولر آبی
                را با یک موتور پیشرفته و کم‌مصرف (BLDC) عوض کنید. برای این کار
                روی «ثبت درخواست تعویض» کلیک کنید. فرآیند ثبت درخواست و خرید
                الکتروموتور تماماً از طریق همین سایت صورت خواهد گرفت. پس از
                دریافت الکتروموتور جدید نصاب‌های ما بین 7 تا 10 روز کاری در محل
                مورد نظر شما و با اعلام قبلی از طریق پیامک حضور یافته و در کمتر
                از 2 ساعت، موتور کولر را تعویض خواهند کرد.
              </p>
            </div>

            {/* ویدیو پلیر سمت چپ */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-start">
              {/* <div className="shadow-xl rounded-xl border-2 border-white/20 bg-black"> */}
                <ModernVideoPlayer />
              {/* </div> */}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default VideoSection;
