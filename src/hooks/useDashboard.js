import { useDispatch, useSelector } from "react-redux";
import {
  fetchServiceRequests,
  fetchServiceRequestById,
  selectOrders,
  selectCurrentOrder,
  selectDashboardLoading,
  selectDashboardError,
} from "../redux/customer/serviceRequestSlice";

export const useDashboard = () => {
  const dispatch = useDispatch();

  const orders = useSelector(selectOrders);
  const currentOrder = useSelector(selectCurrentOrder);
  const loading = useSelector(selectDashboardLoading);
  const error = useSelector(selectDashboardError);

  const loadAllOrders = () => {
    if (!orders || orders.length === 0) dispatch(fetchServiceRequests());
  };

  const loadOrderDetail = (id) => {
    if (!currentOrder || currentOrder.Id !== id) {
      dispatch(fetchServiceRequestById(id));
    }
  };

  return {
    orders,
    currentOrder,
    loading,
    error,
    loadAllOrders,
    loadOrderDetail,
  };
};
