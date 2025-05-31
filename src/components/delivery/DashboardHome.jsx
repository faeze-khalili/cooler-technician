
import React from 'react';
import { Chart, Series, ArgumentAxis, ValueAxis, Legend, Tooltip } from 'devextreme-react/chart';
import { DataGrid, Column } from 'devextreme-react/data-grid';
import 'devextreme/dist/css/dx.light.css';

const DashboardHome = () => {
  const salesData = [
    { month: 'فروردین', sales: 400 },
    { month: 'اردیبهشت', sales: 300 },
    { month: 'خرداد', sales: 500 },
    { month: 'تیر', sales: 700 },
    { month: 'مرداد', sales: 600 },
  ];

  const orders = [
    { id: 1, customer: 'علی رضایی', date: '1404/03/01', total: '1,200,000 تومان' },
    { id: 2, customer: 'زهرا محمدی', date: '1404/03/02', total: '850,000 تومان' },
    { id: 3, customer: 'مهدی احمدی', date: '1404/03/03', total: '2,500,000 تومان' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* کارت‌های اطلاعاتی */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-5 rounded-xl shadow flex items-center">
          <div className="mr-4">
            <p className="text-sm">کاربران فعال</p>
            <p className="text-xl font-bold">1,200</p>
          </div>
        </div>
        <div className="bg-green-500 text-white p-5 rounded-xl shadow flex items-center">
          <div className="mr-4">
            <p className="text-sm">سفارشات امروز</p>
            <p className="text-xl font-bold">350</p>
          </div>
        </div>
        <div className="bg-yellow-500 text-white p-5 rounded-xl shadow flex items-center">
          <div className="mr-4">
            <p className="text-sm">درآمد ماهانه</p>
            <p className="text-xl font-bold">12,000,000 تومان</p>
          </div>
        </div>
      </div>

      {/* نمودار فروش */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">نمودار فروش</h2>
        <Chart dataSource={salesData} id="sales-chart" rtlEnabled={true}>
          <ArgumentAxis />
          <ValueAxis />
          <Series valueField="sales" argumentField="month" type="line" name="فروش" />
          <Legend visible={false} />
          <Tooltip enabled={true} />
        </Chart>
      </div>

      {/* جدول سفارشات اخیر */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">سفارشات اخیر</h2>
        <DataGrid
          dataSource={orders}
          keyExpr="id"
          showBorders={true}
          rtlEnabled={true}
        >
          <Column dataField="customer" caption="مشتری" />
          <Column dataField="date" caption="تاریخ" />
          <Column dataField="total" caption="مبلغ" />
        </DataGrid>
      </div>
    </div>
  );
};

export default DashboardHome;
