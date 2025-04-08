import React, { useState } from "react";
import QrReader from "react-qr-scanner";
import { Button, TextBox, SelectBox } from "devextreme-react";
import { DataGrid, Column, Paging, Pager } from "devextreme-react/data-grid";
import notify from "devextreme/ui/notify";
import "tailwindcss/tailwind.css";

const ReturnRequest = () => {
  const [scannedSerial, setScannedSerial] = useState(""); // شماره سریال اسکن‌شده
  const [selectedProduct, setSelectedProduct] = useState(null); // محصول انتخاب‌شده
  const [returnReason, setReturnReason] = useState(""); // دلیل مرجوعی
  const [qrCode, setQrCode] = useState(""); // شماره سریال از طریق کد QR
  const [isCameraOpen, setIsCameraOpen] = useState(false); // وضعیت دوربین QR
  const [cameraError, setCameraError] = useState(""); // خطای دوربین
  const [products] = useState([ // محصولات موجود
    { id: 1, name: "کولر آبی", serial: "ABC123" },
    { id: 2, name: "کولر آبی", serial: "DEF456" },
    { id: 3, name: "کولر آبی", serial: "GHI789" },
  ]);

  // اسکن بارکد
  const handleScan = (data) => {
    if (data && data.text) {
      const serial = data.text.trim();
      setScannedSerial(serial);
      const product = products.find((p) => p.serial === serial);
      if (product) {
        setSelectedProduct(product);
        notify(`کالا یافت شد: ${product.name}`, "success", 1500);
      } else {
        notify("کالایی با این سریال یافت نشد.", "error", 1500);
      }
    }
  };

  // خطا در اسکن
  const handleError = (err) => {
    setCameraError(err?.message || "خطا در اسکن");
  };

  // هنگام ارسال درخواست مرجوعی
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct || !returnReason) {
      notify("لطفاً کالا و دلیل بازگشت را وارد کنید", "error", 2000);
      return;
    }

    try {
      const response = await fetch("API_ENDPOINT_URL", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer YOUR_ACCESS_TOKEN`,
        },
        body: JSON.stringify({
          productId: selectedProduct.id,
          reason: returnReason,
        }),
      });

      if (!response.ok) throw new Error("ثبت درخواست با خطا مواجه شد.");

      notify("درخواست مرجوعی با موفقیت ثبت شد!", "success", 1500);
      setScannedSerial("");
      setSelectedProduct(null);
      setReturnReason("");
    } catch (error) {
      notify(error.message, "error", 2000);
    }
  };

  // تغییر محصول انتخابی از جستجو
  const handleProductChange = (e) => {
    const product = products.find(p => p.serial === e.value);
    setSelectedProduct(product);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-right">
        📦 درخواست مرجوعی کالا
      </h2>

      {/* اسکن بارکد */}
      <div className="mb-4">
        <label className="block font-medium mb-2 text-right text-gray-600">
          اسکن بارکد یا وارد کردن شماره سریال:
        </label>
        <div className="flex gap-4 items-center mb-4">
          <TextBox
            value={scannedSerial}
            onValueChanged={(e) => setScannedSerial(e.value)}
            placeholder="کد QR محصول یا شماره سریال"
            showClearButton={true}
          />
          <Button
            icon="camera"
            text="اسکن QR"
            type="default"
            onClick={() => setIsCameraOpen(true)}
          />
        </div>
      </div>

      {/* پاپ‌آپ دوربین */}
      {isCameraOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="relative bg-white p-4 rounded-lg w-80">
            <h3 className="text-xl mb-2">📸 اسکن QR Code</h3>
            {cameraError && <p className="text-red-600 mb-2">{cameraError}</p>}
            <QrReader
              delay={300}
              style={{ width: "100%" }}
              onError={handleError}
              onScan={handleScan}
            />
            <Button
              text="بستن دوربین"
              onClick={() => setIsCameraOpen(false)}
              className="mt-2"
            />
          </div>
        </div>
      )}

      {/* فرم دلیل مرجوعی */}
      {selectedProduct && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded mb-6">
          <div className="mb-3">
            <label className="text-right block text-sm font-semibold text-gray-600 mb-1">
              نام کالا:{" "}
              <span className="text-blue-700">{selectedProduct.name}</span>
            </label>
          </div>

          <div className="mb-3">
            <label
              htmlFor="reason"
              className="block text-right text-sm font-medium text-gray-700 mb-1"
            >
              دلیل مرجوعی:
            </label>
            <textarea
              id="reason"
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-blue-500"
              rows={3}
              placeholder="مثلاً: کالا خراب است یا اشتباه ارسال شده..."
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            ثبت درخواست
          </button>
        </form>
      )}

      {/* لیست محصولات */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-right text-gray-800">
          یا یک کالا را از لیست انتخاب کنید:
        </h3>
        <DataGrid
          dataSource={products}
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          hoverStateEnabled={true}
          keyExpr="id"
          height={300}
          onRowClick={(e) => setSelectedProduct(e.data)}
        >
          <Paging defaultPageSize={5} />
          <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
          <Column dataField="name" caption="نام کالا" alignment="center" />
          <Column dataField="serial" caption="سریال" alignment="center" />
        </DataGrid>
      </div>
    </div>
  );
};

export default ReturnRequest;
