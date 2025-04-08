import React, { useState, useEffect } from "react";
import DataGrid, {
  Column,
  SearchPanel,
  Paging,
  Pager,
  Export,
  Toolbar,
  Item as ToolbarItem,
} from "devextreme-react/data-grid";
import notify from "devextreme/ui/notify";
import Api from "../../services/Api";

const RequestHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [searchText, setSearchText] = useState("");
  const fakeHistory = [
    { id: 1, brand: "ارج", model: "Cooler A100", quantity: 5, status: "pending" },
    { id: 2, brand: "ارج", model: "Cooler X200", quantity: 3, status: "approved" },
    { id: 3, brand: "ارج", model: "IceMax 90", quantity: 2, status: "rejected" },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        if (process.env.NODE_ENV === "development") {
          setHistory(fakeHistory);
        } else {
          const response = await Api("API_ENDPOINT_URL", {
            headers: { Authorization: `Bearer YOUR_ACCESS_TOKEN` },
          });
          if (!response.ok) throw new Error("خطا در دریافت داده‌ها");
          const data = await response.json();
          setHistory(data);
        }
      } catch (error) {
        notify(error.message, "error", 1500);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const filteredHistory = history.filter((item) =>
    Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const onExporting = (e) => {
    const format = e.format === "xlsx" ? "Excel" : "PDF";
    notify(`خروجی ${format} با موفقیت ایجاد شد!`, "success", 1500);
  };

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl md:text-2xl font-semibold text-blue-800 text-center md:text-right mb-4">
        📥 تاریخچه درخواست‌ها
      </h2>

      <input
        type="text"
        placeholder="🔍 جستجو بین اطلاعات..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full mb-4 p-2 border border-gray-300 rounded"
      />

      {loading ? (
        <p className="text-center">در حال بارگذاری...</p>
      ) : isMobile ? (
        <div className="space-y-4">
          {filteredHistory.map((item) => (
            <div key={item.id} className="bg-gray-50 p-4 rounded shadow">
              <p><strong>برند:</strong> {item.brand}</p>
              <p><strong>مدل:</strong> {item.model}</p>
              <p><strong>تعداد:</strong> {item.quantity}</p>
              <p><strong>تاریخ:</strong> {new Date(item.date).toLocaleDateString("fa-IR")}</p>
              <p><strong>وضعیت:</strong> {item.status === "approved" ? "✔️ تایید شده" : item.status === "rejected" ? "❌ رد شده" : "⏳ در انتظار"}</p>
            </div>
          ))}
        </div>
      ) : (
        <DataGrid
          dataSource={filteredHistory}
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          hoverStateEnabled={true}
          wordWrapEnabled={true}
          width={"100%"}
          columnHidingEnabled={true}
          keyExpr="id"
        >
          <SearchPanel visible={false} /> {/* چون خودمون سرچ داریم */}
          <Paging defaultPageSize={5} />
          <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
          <Export
            enabled={true}
            formats={["pdf", "xlsx"]}
            onExporting={onExporting}
          />
          <Column dataField="brand" caption="برند" alignment="center" />
          <Column dataField="model" caption="مدل" alignment="center" />
          <Column dataField="quantity" caption="تعداد" alignment="center" />
          <Column
            dataField="date"
            caption="تاریخ"
            alignment="center"
            dataType="date"
            customizeText={(cell) =>
              new Date(cell.value).toLocaleDateString("fa-IR")
            }
          />
          <Column
            dataField="status"
            caption="وضعیت"
            alignment="center"
            cellRender={({ value }) =>
              value === "approved" ? "✔️ تایید شده" : value === "rejected" ? "❌ رد شده" : "⏳ در انتظار"
            }
          />
          <Toolbar>
            <ToolbarItem name="exportButton" />
          </Toolbar>
        </DataGrid>
      )}
    </div>
  );
};

export default RequestHistory;
