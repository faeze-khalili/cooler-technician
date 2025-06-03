// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchTodayOrders,
//   fetchPastOrders,
//   fetchFutureOrders,
// } from "../../redux/courier/courierThunks";

// const DataLoader = () => {
//   const dispatch = useDispatch();

//   const {
//     today,
//     past,
//     future,
//     loadingStates,
//   } = useSelector((state) => state.courier);

//   useEffect(() => {
//     if (loadingStates.todayOrders === "idle" && today.length === 0) {
//       dispatch(fetchTodayOrders());
//     }

//     if (loadingStates.pastOrders === "idle" && past.length === 0) {
//       dispatch(fetchPastOrders());
//     }

//     if (loadingStates.futureOrders === "idle" && future.length === 0) {
//       dispatch(fetchFutureOrders());
//     }

   
//   }, [
//     dispatch,
//     today.length,
//     past.length,
//     future.length,
//     loadingStates.todayOrders,
//     loadingStates.pastOrders,
//     loadingStates.futureOrders,
  
//   ]);

//   return null;
// };

// export default DataLoader;
