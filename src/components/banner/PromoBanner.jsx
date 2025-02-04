import React from "react";
import Container from "../container/Container";
import repairman from "../../assets/img/repair1.webp"; 
import Button from "../button/ButtonCom"
const PromoBanner = () => {
  return (
    <Container>
      <div className="w-full relative flex justify-center px-4 py-8 rounded-md bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg">
        <div className="w-full border-2 border-white rounded-md text-white shadow-xl overflow-hidden flex flex-col md:flex-row items-center p-6 md:p-10">
          
         {/* تصویر سمت چپ - بزرگ‌تر و سه‌بعدی */}
                <div className="hidden md:flex flex-1 justify-center md:justify-start">
                <img
                  src={repairman} 
                  alt="Business Growth"
                  className="w-[300px] md:w-[300px] lg:w-[350px] absolute bottom-0 right-0 drop-shadow-lg overflow-visible"
                />
                </div>

                {/* متن و دکمه */}
          <div className="flex-1 text-center md:text-center space-y-4">
            <h4 className="text-lg md:text-xl lg:text-2xl">
                نصابان محترم لطفا جهت ثبت نام و تائید هویت در سایت ثبت نام کرده و مدارک درخواستی را ارسال نمایید.
            </h4>
            
          </div>

          {/* تصویر سمت راست */}
          <div className="mt-4 md:flex flex-1 justify-end">
            {/* <img
              src="/images/businessman.png" // ❓ اطمینان حاصل کنید که این تصویر در پوشه `public/images` باشد
              alt="Business Man"
              className="w-40 lg:w-48"
            /> */
            }
            <Button className="text-white py-2 px-6 shadow-md transition-transform duration-300 ease-in-out hover:scale-105">
            ثبت نام سرویس کاران            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PromoBanner;
