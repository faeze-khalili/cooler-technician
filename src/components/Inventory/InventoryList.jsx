import React, { useState, useEffect } from "react";
import DataGrid, { Column, Paging, SearchPanel, Button as GridButton } from "devextreme-react/data-grid";
import TextBox from "devextreme-react/text-box";
import Button from "devextreme-react/button";
import { FaPlus, FaCamera, FaBarcode, FaEdit, FaTrash } from "react-icons/fa";
import { showNotification } from "../../utils/soundHelper";
import QrReader from "react-qr-scanner";
import axios from "axios";
import "./InventoryList.css";

// داده فیک برای حالت توسعه
const fakeInventory = [
  { id: 1, name: "محصول 1", serialNumber: "QR001", status: "موجود" },
  { id: 2, name: "محصول 2", serialNumber: "QR002", status: "موجود" },
  { id: 3, name: "محصول 3", serialNumber: "QR003", status: "موجود" },
];

const InventoryList = () => {
  const [inventory, setInventory] = useState([]);
  const [qrCode, setQrCode] = useState("");
  const [productName, setProductName] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");

  // استفاده از داده فیک در حالت توسعه
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      setInventory(fakeInventory);
    } else {
      // در اینجا می‌توانید فراخوانی API را انجام دهید
      const fetchInventory = async () => {
        try {
          const response = await axios.get("/api/inventory");
          setInventory(response.data);
        } catch (error) {
          showNotification("خطا در بارگذاری موجودی انبار", "error");
        }
      };
      fetchInventory();
    }
  }, []);

  // 📥 افزودن یا ویرایش محصول
  const handleSaveProduct = async () => {
    if (!qrCode || !productName) {
      showNotification("کد QR یا نام محصول وارد نشده!", "error");
      return;
    }

    // جلوگیری از ارسال داده‌های مخرب
    const sanitizedProductName = sanitizeInput(productName);
    const sanitizedQrCode = sanitizeInput(qrCode);

    try {
      if (editMode) {
        await axios.put(`/api/inventory/${editId}`, { name: sanitizedProductName, serialNumber: sanitizedQrCode });
        showNotification("محصول با موفقیت ویرایش شد!", "success");
        setEditMode(false);
        setEditId(null);
      } else {
        await axios.post("/api/inventory", { name: sanitizedProductName, serialNumber: sanitizedQrCode, status: "موجود" });
        showNotification("محصول با موفقیت اضافه شد!", "success");
      }
      // Reload inventory after operation
      const response = await axios.get("/api/inventory");
      setInventory(response.data);
    } catch (error) {
      showNotification("خطا در ذخیره محصول", "error");
    }

    setQrCode("");
    setProductName("");
  };

  // ✅ ثبت محصول به عنوان "استفاده شده"
  const handleUseProduct = async (id) => {
    if (!orderNumber) {
      showNotification("شماره سفارش وارد نشده!", "error");
      return;
    }

    try {
      await axios.put(`/api/inventory/${id}/use`, { orderNumber });
      showNotification(`محصول با شماره سفارش ${orderNumber} استفاده شد!`, "success");
      setOrderNumber("");
    } catch (error) {
      showNotification("خطا در استفاده از محصول", "error");
    }
  };

  // ✏️ شروع ویرایش محصول
  const handleEdit = (product) => {
    setEditMode(true);
    setEditId(product.id);
    setProductName(product.name);
    setQrCode(product.serialNumber);
  };

  // ❌ حذف محصول
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/inventory/${id}`);
      showNotification("محصول با موفقیت حذف شد!", "success");
      // Reload inventory after deletion
      const response = await axios.get("/api/inventory");
      setInventory(response.data);
    } catch (error) {
      showNotification("خطا در حذف محصول", "error");
    }
  };

  // 📷 مدیریت اسکن QR Code
  const handleScan = (data) => {
    if (data) {
      setQrCode(data.text);
      showNotification("کد QR با موفقیت اسکن شد!", "success");
      setIsCameraOpen(false);
    }
  };

  const handleError = (err) => {
    setCameraError("خطا در دسترسی به دوربین!");
    showNotification("خطا در دسترسی به دوربین!", "error");
    console.error(err);
  };

  // ضد XSS برای ورود داده‌ها
  const sanitizeInput = (input) => {
    const element = document.createElement("div");
    if (input) {
      element.innerText = input;
      return element.innerHTML;
    }
    return "";
  };

  return (
    <div className="inventory-list-container p-4">
      <h2 className="title text-2xl mb-4">📦 مدیریت موجودی انبار</h2>

      {/* 🔍 افزودن یا ویرایش محصول */}
      <div className="flex gap-4 items-center mb-4">
        <TextBox
          value={productName}
          onValueChanged={(e) => setProductName(e.value)}
          placeholder="نام محصول"
          showClearButton={true}
        />
        <TextBox
          value={qrCode}
          onValueChanged={(e) => setQrCode(e.value)}
          placeholder="کد QR محصول"
          showClearButton={true}
        />
        <Button
          icon={editMode ? "edit" : "plus"}
          text={editMode ? "ویرایش" : "افزودن"}
          type={editMode ? "default" : "success"}
          onClick={handleSaveProduct}
        />
        <Button
          icon="camera"
          text="اسکن QR"
          type="default"
          onClick={() => setIsCameraOpen(true)}
        />
      </div>

      {/* 📷 پاپ‌آپ دوربین */}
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

      {/* 🗃️ نمایش موجودی انبار */}
      <DataGrid
        dataSource={inventory}
        showBorders={true}
        columnAutoWidth={true}
        rowAlternationEnabled={true}
        hoverStateEnabled={true}
        wordWrapEnabled={true}
        height={400}
      >
        <SearchPanel visible={true} placeholder="🔍 جستجو..." />
        <Paging defaultPageSize={5} />
        <Column dataField="name" caption="نام محصول" alignment="center" />
        <Column dataField="serialNumber" caption="شماره سریال" alignment="center" />
        <Column dataField="status" caption="وضعیت" alignment="center" />
        <Column type="buttons" caption="عملیات" alignment="center">
          <GridButton
            name="edit"
            text="ویرایش"
            onClick={(e) => handleEdit(e.row.data)}
          />
          <GridButton
            name="delete"
            text="حذف"
            onClick={(e) => handleDelete(e.row.data.id)}
          />
          <GridButton
            name="use"
            text="استفاده"
            onClick={(e) => handleUseProduct(e.row.data.id)}
          />
        </Column>
      </DataGrid>
    </div>
  );
};

export default InventoryList;
