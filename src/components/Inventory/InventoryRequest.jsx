// import React, { useState } from "react";
// import DataGrid, { Column, Paging, Button as GridButton } from "devextreme-react/data-grid";
// import SelectBox from "devextreme-react/select-box";
// import NumberBox from "devextreme-react/number-box";
// import Button from "devextreme-react/button";
// import { showNotification } from "../../utils/soundHelper";
// import useCoolerData from "../../hooks/useCoolerData";
// import "./InventoryRequest.css";
// import { useAuth } from "../../context/AuthContext";

// const InventoryRequest = () => {
//   const { data: coolers, loading, error } = useCoolerData();
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);
//   const [requests, setRequests] = useState([]);

//   // 📥 افزودن کالا
//   const handleAddRequest = () => {
//     if (!selectedProduct || quantity <= 0) {
//       showNotification("کالا یا تعداد نامعتبر است!", "error");
//       return;
//     }

//     const newRequest = {
//       id: Date.now(),
//       name: selectedProduct.Brand || "بدون نام",
//       serialNumber: selectedProduct.Id,
//       quantity,
//     };

//     setRequests((prev) => [...prev, newRequest]);
//     showNotification("کالا به درخواست اضافه شد!", "success");
//     setSelectedProduct(null);
//     setQuantity(1);
//   };

//   // ❌ حذف کالا
//   const handleDeleteRequest = (id) => {
//     setRequests((prev) => prev.filter((item) => item.id !== id));
//     showNotification("کالا از درخواست حذف شد!", "info");
//   };

//   // 🚀 ارسال درخواست
//   const handleSubmitRequest = () => {
//     if (requests.length === 0) {
//       showNotification("لیست درخواست خالی است!", "error");
//       return;
//     }
//     console.log("درخواست کالا:", requests);
//     showNotification("درخواست با موفقیت ثبت شد!", "success");
//     setRequests([]);
//   };

//   return (
//     <div className="p-6 max-w-4xl mx-auto bg-gray-50 shadow-lg rounded-lg">
//       <h2 className="text-2xl font-semibold text-blue-800 text-right mb-6">📥 درخواست کالا</h2>

//       {loading && (
//         <p className="text-gray-600 text-center">⏳ در حال بارگذاری...</p>
//       )}
//       {error && (
//         <p className="text-red-600 text-center">❌ خطا در دریافت کالاها: {error}</p>
//       )}

//       {/* 🔍 فرم افزودن کالا */}
//       <div className="flex flex-col sm:flex-col gap-4 items-center mb-6">
//         <SelectBox
//           dataSource={coolers || []}
//           valueExpr="Id"
//           displayExpr={(item) => item ? `${item.Brand} - ${item.ManufactureYear}` : ""}
//           placeholder="انتخاب کالا"
//           value={selectedProduct?.Id}
//           onValueChanged={(e) =>
//             setSelectedProduct(coolers.find((item) => item.Id === e.value))
//           }
//           className="w-full sm:w-2/3 bg-white shadow-sm rounded-md"
//         />
//         <NumberBox
//           value={quantity}
//           min={1}
//           placeholder="تعداد"
//           showSpinButtons={true}
//           onValueChanged={(e) => setQuantity(e.value)}
//           className="w-full sm:w-2/3 bg-white shadow-sm rounded-md"
//         />
//         <Button
//           icon="plus"
//           text="افزودن"
//           type="success"
//           stylingMode="contained"
//           onClick={handleAddRequest}
//           className="w-full sm:w-2/3 bg-secondary text-white rounded-md hover:bg-primary-blue transition-all"
//         />
//       </div>

//       {/* 📋 لیست درخواست‌ها */}
//       <div className="flex flex-col sm:flex-col gap-4 items-center mb-6">
//         <DataGrid
//           dataSource={requests}
//           showBorders={true}
//           columnAutoWidth={true}
//           rowAlternationEnabled={true}
//           hoverStateEnabled={true}
//           wordWrapEnabled={true}
//           height={300}
//           width={"100%"}
//           allowColumnResizing={true}
//           className="request-grid"
//         >
//           <Paging defaultPageSize={5} />
//           <Column dataField="name" caption="نام کالا" alignment="center" />
//           <Column dataField="serialNumber" caption="شماره سریال" alignment="center" />
//           <Column dataField="quantity" caption="تعداد" alignment="center" />
//           <Column type="buttons" caption="عملیات" alignment="center">
//             <GridButton
//               name="delete"
//               text="حذف"
//               onClick={(e) => handleDeleteRequest(e.row.data.id)}
//               className="bg-red-500 text-white rounded-md hover:bg-red-600"
//             />
//           </Column>
//         </DataGrid>
//       </div>

//       {/* 🚀 دکمه ارسال درخواست */}
//       <div className="flex justify-center mt-6">
//         <Button
//           text="ثبت درخواست"
//           type="default"
//           stylingMode="contained"
//           onClick={handleSubmitRequest}
//           icon="check"
//           className="w-full sm:w-1/2 bg-primary-blue text-white rounded-md hover:bg-blue-700 transition-all"
//         />
//       </div>
//     </div>
//   );
// };

// export default InventoryRequest;
import React, { useState, useEffect } from "react";
import DataGrid, {
  Column,
  Paging,
  Button as GridButton,
} from "devextreme-react/data-grid";
import SelectBox from "devextreme-react/select-box";
import NumberBox from "devextreme-react/number-box";
import Button from "devextreme-react/button";
import { showNotification } from "../../utils/soundHelper";
import useCoolerData from "../../hooks/useCoolerData";
import "./InventoryRequest.css";
import Api from "../../services/Api";

const InventoryRequest = () => {
  const { data: coolers, loading, error } = useCoolerData();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [requests, setRequests] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  // افزودن کالا به لیست درخواست‌ها
  const handleAddRequest = () => {
    if (!selectedProduct || quantity <= 0) {
      showNotification("کالا یا تعداد نامعتبر است!", "error");
      return;
    }

    const newRequest = {
      id: Date.now(),
      name: selectedProduct.Brand || "بدون نام",
      serialNumber: selectedProduct.Id,
      quantity,
    };

    setRequests((prev) => [...prev, newRequest]);
    showNotification("کالا به درخواست اضافه شد!", "success");
    setSelectedProduct(null);
    setQuantity(1);
  };

  // حذف کالا از لیست درخواست‌ها
  const handleDeleteRequest = (id) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    showNotification("کالا از درخواست حذف شد!", "info");
  };

  // ارسال درخواست‌ها به سرور
  const handleSubmitRequest = async () => {
    if (requests.length === 0) {
      showNotification("لیست درخواست خالی است!", "error");
      return;
    }

    setSubmitting(true);

    try {
      const response = await Api("API_ENDPOINT_URL", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // اضافه کردن هدرهای مورد نیاز مانند توکن احراز هویت
        },
        body: JSON.stringify({ requests }),
      });

      if (!response.ok) {
        throw new Error("خطا در ارسال درخواست");
      }

      showNotification("درخواست با موفقیت ثبت شد!", "success");
      setRequests([]);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-50 shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold text-blue-800 text-right mb-6">
        📥 درخواست کالا
      </h2>

      {loading && (
        <p className="text-gray-600 text-center">⏳ در حال بارگذاری...</p>
      )}
      {error && (
        <p className="text-red-600 text-center">
          ❌ خطا در دریافت کالاها: {error}
        </p>
      )}

      {/* فرم افزودن کالا */}
      <div className="flex flex-col sm:flex-row gap-4 items-center mb-6">
        <SelectBox
          dataSource={coolers || []}
          valueExpr="Id"
          displayExpr={(item) =>
            item ? `${item.Brand} - ${item.ManufactureYear}` : ""
          }
          placeholder="انتخاب کالا"
          value={selectedProduct?.Id}
          onValueChanged={(e) =>
            setSelectedProduct(coolers.find((item) => item.Id === e.value))
          }
          className="w-full sm:w-2/4 bg-white shadow-sm rounded-md"
        />
        <NumberBox
          value={quantity}
          min={1}
          placeholder="تعداد"
          showSpinButtons={true}
          onValueChanged={(e) => setQuantity(e.value)}
          className="w-full sm:w-1/4 bg-white shadow-sm rounded-md"
        />
        <Button
          icon="plus"
          text="افزودن"
          type="success"
          stylingMode="contained"
          onClick={handleAddRequest}
          className="w-full sm:w-1/4 bg-secondary text-white rounded-md hover:bg-primary-blue transition-all"
        />
      </div>

      {/* لیست درخواست‌ها */}
      <div className="overflow-x-auto">
        <DataGrid
          dataSource={requests}
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          hoverStateEnabled={true}
          wordWrapEnabled={true}
          height={300}
          width={"100%"}
          allowColumnResizing={true}
          columnHidingEnabled={true}
          className="request-grid"
        >
          <Paging defaultPageSize={5} />
          <Column dataField="name" caption="نام کالا" alignment="center" />
          <Column
            dataField="serialNumber"
            caption="شماره سریال"
            alignment="center"
          />
          <Column dataField="quantity" caption="تعداد" alignment="center" />
          <Column
            caption="عملیات"
            alignment="center"
            cellRender={(cellData) => (
              <Button
                text="حذف"
                type="danger"
                stylingMode="contained"
                onClick={() => handleDeleteRequest(cellData.data.id)}
                className="bg-red-500 text-white rounded-md hover:bg-red-600"
              />
            )}
          />
        </DataGrid>
      </div>

      {/* دکمه ارسال درخواست */}
      <div className="flex justify-center mt-6">
        <Button
          text={submitting ? "در حال ارسال..." : "ثبت درخواست"}
          type="default"
          stylingMode="contained"
          onClick={handleSubmitRequest}
          icon="check"
          disabled={submitting}
          className="w-full sm:w-1/2 bg-primary-blue text-white rounded-md hover:bg-blue-700 transition-all"
        />
      </div>
    </div>
  );
};

export default InventoryRequest;
