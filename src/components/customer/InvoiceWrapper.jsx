import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchServiceRequestById } from "../../redux/customer/serviceRequestSlice";
import InvoicePage from "./InvoicePage";
import ClipLoader from "react-spinners/ClipLoader";

const InvoiceWrapper = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await dispatch(fetchServiceRequestById(id)).unwrap();
        setOrder(data);
      } catch {
        // هندل خطا
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader size={32} color="#2563EB" />
      </div>
    );
  }

  return <InvoicePage order={order} />;
};

export default InvoiceWrapper;
