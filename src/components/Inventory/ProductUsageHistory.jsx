import React, { useState, useEffect } from "react";
import DataGrid, { Column, SearchPanel, Pager, Paging } from "devextreme-react/data-grid";
import { useInventory } from "../../contexts/InventoryContext";
import { showNotification } from "../../utils/soundHelper";
import { FaCheckCircle, FaFilter, FaSort } from "react-icons/fa";
import "./ProductUsageHistory.css";

const ProductUsageHistory = () => {
  const { usageHistory } = useInventory();
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    if (usageHistory.length === 0) {
      showNotification("هیچ محصولی استفاده نشده است!", "info");
    }
  }, [usageHistory]);

  return (
    <div className="usage-history-container">
      <h2 className="title">📜 گزارش محصولات استفاده شده</h2>

      <div className="filter-section">
        <input
          type="text"
          placeholder="🔍 جستجو..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="search-input"
        />
        <button className="filter-button">
          <FaFilter /> فیلتر
        </button>
        <button className="sort-button">
          <FaSort /> مرتب‌سازی
        </button>
      </div>

      <DataGrid
        dataSource={usageHistory.filter(item =>
          item.customer.toLowerCase().includes(filterText.toLowerCase())
        )}
        showBorders={true}
        columnAutoWidth={true}
        rowAlternationEnabled={true}
        hoverStateEnabled={true}
        wordWrapEnabled={true}
        height={400}
        className="data-grid"
      >
        <SearchPanel visible={true} placeholder="🔍 جستجوی مشتری" />
        <Paging defaultPageSize={5} />
        <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />

        <Column dataField="name" caption="نام محصول" />
        <Column dataField="serialNumber" caption="شماره سریال" />
        <Column dataField="customer" caption="مشتری" />
        <Column dataField="status" caption="وضعیت" />
      </DataGrid>
    </div>
  );
};

export default ProductUsageHistory;
