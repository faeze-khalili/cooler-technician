import React, { useEffect, useState } from "react";
import DataGrid, {
  Column,
  SearchPanel,
  Paging,
  Pager,
  FilterRow,
  HeaderFilter,
  Summary,
  TotalItem,
  Export,
  ColumnChooser,
} from "devextreme-react/data-grid";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInventory,
  fetchInventoryById,
  updateInventoryStatus,
} from "../../redux/slices/inventorySlice";
import InventoryStatusModal from "./InventoryStatusModal";
import InventoryDetailsModal from "./InventoryDetailsModal";
import { toast } from "react-toastify";

const InventoryView = () => {
  const dispatch = useDispatch();
  const { inventoryList, inventoryDetails, loading, error } = useSelector(
    (state) => state.inventory
  );

  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [newStatusId, setNewStatusId] = useState("");
  const [statusNotes, setStatusNotes] = useState("");

  useEffect(() => {
    dispatch(fetchInventory());
  }, [dispatch]);

  const openDetailsModal = async (id) => {
    await dispatch(fetchInventoryById(id));
    setDetailsModalOpen(true);
  };

  const openStatusModal = (item) => {
    setSelectedItem(item);
    setNewStatusId("");
    setStatusNotes("");
    setStatusModalOpen(true);
  };

  const handleStatusUpdate = async () => {
    if (!selectedItem || !newStatusId) return;
    try {
      await dispatch(
        updateInventoryStatus({
          id: selectedItem.Id,
          status: {
            NewStatusId: parseInt(newStatusId),
            Notes: statusNotes,
          },
        })
      ).unwrap();

      toast.success("وضعیت کالا با موفقیت تغییر کرد");
      setStatusModalOpen(false);
      dispatch(fetchInventory());
    } catch (err) {
      toast.error(err?.Message || "خطا در تغییر وضعیت کالا");
    }
  };

  if (loading) return <p className="text-blue-600">در حال بارگذاری...</p>;
  if (error) return <p className="text-red-600">خطا: {error}</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4">موجودی انبار</h2>
      <div className="overflow-x-auto">
        <DataGrid
          dataSource={inventoryList}
          keyExpr="Id"
          showBorders
          columnAutoWidth
          rowAlternationEnabled
          rtlEnabled
          className="rounded-lg shadow-md border"
          allowColumnResizing={true}
          columnHidingEnabled={true}
        >
          <SearchPanel visible highlightCaseSensitive={false} width={300} />
          <FilterRow visible />
          <HeaderFilter visible />
          <ColumnChooser enabled />
          <Paging defaultPageSize={10} />
          <Pager
            showPageSizeSelector
            allowedPageSizes={[10, 20, 50]}
            showInfo
          />
          <Export enabled allowExportSelectedData />

          <Column dataField="ProductName" caption="نام محصول" />
          <Column dataField="SerialNumber" caption="سریال" />
          <Column dataField="Status" caption="وضعیت" />
          <Column
            dataField="AssignmentDate"
            caption="تاریخ تخصیص"
            dataType="date"
          />
          <Column
            caption="عملیات"
            cellRender={(cellData) => (
              <div className="flex flex-col space-y-2">
                <button
                  type="button"
                  onClick={() => openDetailsModal(cellData.data.Id)}
                  className="bg-gray-500 text-white px-3 py-1 rounded"
                >
                  مشاهده جزئیات
                </button>
                <button
                  type="button"
                  onClick={() => openStatusModal(cellData.data)}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  تغییر وضعیت
                </button>
              </div>
            )}
          />

          <Summary>
            <TotalItem
              column="Id"
              summaryType="count"
              displayFormat="تعداد کل: {0}"
            />
          </Summary>
        </DataGrid>
      </div>

      {/* مودال جزئیات کالا */}
      <InventoryDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        inventoryDetails={inventoryDetails}
      />

      {/* مودال تغییر وضعیت */}
      <InventoryStatusModal
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        onSubmit={handleStatusUpdate}
        selectedItem={selectedItem}
        newStatusId={newStatusId}
        setNewStatusId={setNewStatusId}
        statusNotes={statusNotes}
        setStatusNotes={setStatusNotes}
      />
    </div>
  );
};

export default InventoryView;
