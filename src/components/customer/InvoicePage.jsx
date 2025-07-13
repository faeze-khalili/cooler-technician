import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import logo from "../../assets/img/farsi.png";
// import stamp from "../../assets/img/stamp.png";
// import signature from "../../assets/img/signature.png";
import { FaPrint, FaFilePdf } from "react-icons/fa";
import logoUrl from "./company-logo.svg";
import ecoolFarsi from "../../assets/img/ecool-Farsi.png"


const InvoicePage = ({ order }) => {
  const componentRef = useRef();

  if (!order || order.PaymentStatus?.Id !== 3) {
    return (
      <div className="p-6 text-center text-red-600">
        فقط فاکتور پرداخت‌شده قابل مشاهده است.
      </div>
    );
  }

  const handlePrint = useReactToPrint({
    content: () => {
      if (!componentRef.current) {
        console.warn("⚠️ Ref is not ready");
        return null;
      }
      return componentRef.current;
    },
    documentTitle: `Invoice-${order?.Id}`,
    removeAfterPrint: true,
  });

 // تبدیل SVG به Base64
const getBase64Logo = async () => {
  try {
    const response = await fetch(logoUrl);
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("خطا در بارگذاری لوگو:", error);
    return null;
  }
};

// تغییر در handleDownloadPDF
const handleDownloadPDF = async () => {
  const el = componentRef.current;
  if (!el) return;
  
  // تبدیل لوگو به Base64 قبل از تولید PDF
  const base64Logo = await getBase64Logo();
  
  // اگر لوگو وجود دارد، آن را جایگزین کن
  if (base64Logo) {
    const logoElements = el.querySelectorAll('img[src*="company-logo"]');
    logoElements.forEach(img => {
      img.src = base64Logo;
    });
  }
  
  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    width: 794,
    height: 1123,
    backgroundColor: "#fff",
  });
  
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "pt", "a4");
  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = (canvas.height * pdfW) / canvas.width;
  pdf.addImage(imgData, "PNG", 0, 0, pdfW, pdfH);
  pdf.save(`Invoice-${order?.Id}.pdf`);
};

  const formatPrice = (val) => `${val?.toLocaleString("fa-IR")} ریال`;

  if (!order)
    return <div className="p-6 text-center">هیچ فاکتوری یافت نشد.</div>;

  return (
    <div className="bg-gray-100 py-10 px-4 sm:px-10 font-vazir text-[13px] leading-relaxed">
      <div className="flex justify-center gap-4 mb-8 print:hidden">
        {/* <button
          onClick={() => {
            if (componentRef.current) handlePrint();
            else toast.error("فاکتور آماده چاپ نیست.");
          }}
          className="flex items-center gap-2 border border-green-700 text-green-700 hover:bg-green-50 px-5 py-2 rounded-lg shadow-sm transition"
        >
          <FaPrint className="text-lg" />
          <span className="font-semibold text-sm">چاپ فاکتور</span>
        </button> */}

        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 border border-blue-700 text-blue-700 hover:bg-blue-50 px-5 py-2 rounded-lg shadow-sm transition"
        >
          <FaFilePdf className="text-lg" />
          <span className="font-semibold text-sm">دانلود PDF</span>
        </button>
      </div>
      <div
        ref={componentRef}
        className="a4-container mx-auto bg-white shadow-md rounded-xl"
      >
        <div className="p-6">
          <h1 className="text-xl font-bold text-blue-800 mb-4 text-center">
            فاکتور رسمی فروش
          </h1>
          {/* سربرگ */}
          <div className="flex justify-between items-center border-b pb-4 mb-4">
            <div>
              <p className="text-xs text-gray-600 mt-1">
                شماره سفارش: <strong>{order.Id}</strong>
              </p>
              <p className="text-xs text-gray-600">
                تاریخ: {new Date(order.RequestDate).toLocaleDateString("fa-IR")}
              </p>
            </div>

            <img src={ecoolFarsi} alt="لوگو" className="w-24 h-auto" />
          </div>

          {/* فروشنده و خریدار */}
          <div className="grid grid-cols-2 gap-4 border border-gray-300 rounded-lg p-4 text-sm mb-6">
            <div>
              <h2 className="font-bold text-blue-700 mb-1">فروشنده</h2>
              <ul className="space-y-0.5 text-gray-700 text-xs">
                <li>شرکت نوآور تدبیر (سهامی خاص)</li>
                <li>شماره ثبت: 128234</li>
                <li>شناسه ملی: 10101716044</li>
                <li>شماره اقتصادی: 41114115411</li>
                <li>
                  آدرس: شهرک فرهنگیان، آزادی، خیابان مصطفی خمینی، بزرگراه لشگری،
                  صنعتی ارج
                </li>
                <li>تلفن: 021-44565495</li>
                <li>کد پستی: 1398816111</li>
              </ul>
            </div>
            <div className="border-r pr-4 text-right">
              <h2 className="font-bold text-blue-700 mb-1">خریدار</h2>
              <ul className="space-y-0.5 text-gray-700 text-xs">
                <li>
                  نام و نام خانوادگی:{order.Customer?.FullName || "مشتری گرامی"}
                </li>
                {/* <li>کد ملی/اقتصادی: {"—"}</li> */}
                <li>تلفن: {order.Customer?.PhoneNumber || "—"}</li>
                <li>کد ملی: {order.Customer?.NationalCode || "—"} </li>
                <li>آدرس: {order.Address || "ثبت نشده"}</li>
              </ul>
            </div>
          </div>

          {/* جدول اقلام */}
          <table className="w-full text-center border text-xs mb-6">
            <thead className="bg-gray-100 text-gray-800">
              <tr>
                <th className="border px-2 py-2">ردیف</th>
                <th className="border px-2 py-2">شماره سفارش</th>
                <th className="border px-2 py-2">شرح کالا/خدمت</th>
                <th className="border px-2 py-2">تعداد</th>
                <th className="border px-2 py-2">مبلغ واحد</th>
                <th className="border px-2 py-2">مبلغ کل</th>
              </tr>
            </thead>
            <tbody>
              {order.RequestItems?.map((item, idx) => (
                <tr
                  key={item.Id}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="border py-2">{idx + 1}</td>
                  <td className="border py-2">{order.Id}</td>
                  <td className="border text-right px-2 py-2">
                    {item.CoolerUnit?.Title}
                    {item.Services?.length > 0 && (
                      <ul className="list-disc pr-4 text-[10px] text-gray-600 mt-1">
                        {item.Services.map((srv) => (
                          <li key={srv.Id}>
                            {srv.Title} × {srv.Quantity}
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                  <td className="border py-2">{item.Quantity}</td>
                  <td className="border py-2">{formatPrice(item.UnitPrice)}</td>
                  <td className="border py-2">
                    {formatPrice(item.TotalPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* خلاصه خرید */}
          <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 max-w-sm ml-auto text-sm space-y-2 mb-10">
            <div className="flex justify-between">
              <span>جمع اقلام:</span>
              <span>{formatPrice(order.ItemsPrice)}</span>
            </div>
            <div className="flex justify-between">
              <span>هزینه ارسال:</span>
              <span>{formatPrice(order.DeliveryFee)}</span>
            </div>
            <div className="flex justify-between font-bold text-blue-800">
              <span>مبلغ کل نهایی:</span>
              <span>{formatPrice(order.TotalPrice)}</span>
            </div>
          </div>

          {/* مهر و امضای دیجیتال */}
          <div className="flex justify-end items-center gap-6 mt-12">
            <div className="text-center text-xs text-gray-600">
              <p>مدیرعامل شرکت</p>
              <img src={ecoolFarsi} alt="لوگو" className="w-24 h-auto my-10" />
              <p className="mt-1">
                تاریخ: {new Date().toLocaleDateString("fa-IR")}
              </p>
            </div>
            {/* <img
              src={stamp}
              alt="مهر شرکت"
              className="w-20 h-20 object-contain opacity-90"
            /> */}
          </div>
        </div>
      </div>

      {/* دکمه‌های شیک انتهای صفحه */}
    </div>
  );
};

export default InvoicePage;
