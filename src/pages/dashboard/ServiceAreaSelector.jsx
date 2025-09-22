// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchServiceAreaList,
//   addServiceArea,
//   deleteServiceArea,
//   clearServiceAreaMessage 
// } from "../../redux/slices/serviceAreaSlice";
// import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";
// import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// const ServiceAreaSelector = () => {
//   const dispatch = useDispatch();

//   const {
//     cities,
//     areas: serviceAreas,
//     loading,
//     error,
//     message,
//   } = useSelector((state) => state.serviceArea);
//   const {
//     data: profileData,
//     loading: profileLoading,
//     error: profileError,
//   } = useSelector((state) => state.profile);
//   const token = useSelector((state) => state.auth.token);

//   const [selectedCityName, setSelectedCityName] = useState("");
//   const [selectedAreas, setSelectedAreas] = useState([]);

//   useEffect(() => {
//     dispatch(fetchServiceAreaList());
//   }, [dispatch]);

//  useEffect(() => {
//   if (error) {
//     showToastOnce(
//       typeof error === "string" ? error : error.Message || "خطایی رخ داده است",
//       "error",
//       TOAST_IDS.ERROR
//     );
//     dispatch(clearServiceAreaMessage());
//   }

//   if (message) {
//     showToastOnce(message, "success", TOAST_IDS.SUCCESS);
//     dispatch(clearServiceAreaMessage());
//   }

//   if (profileError) {
//     showToastOnce(profileError, "error", TOAST_IDS.ERROR);
//   }
// }, [error, message, profileError, dispatch]);


//   const handleCityChange = (e) => {
//     setSelectedCityName(e.target.value);
//     setSelectedAreas([]);
//   };

//   const toggleArea = (id) => {
//     setSelectedAreas((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

// const handleSubmit = async () => {
//   try {
//     const payload = { ServiceAreaIds: selectedAreas };
//     const response = await dispatch(addServiceArea({ ServiceAreaIds: selectedAreas })).unwrap();
    
//     showToastOnce(response.Message || "مناطق با موفقیت اضافه شدند", "success", TOAST_IDS.SUCCESS);
//     setSelectedAreas([]);
//   } catch (err) {
//     showToastOnce(`خطا در ثبت مناطق: ${err?.Message || "خطای ناشناخته"}`, "error", TOAST_IDS.ERROR);
//   }
// };


// const handleDelete = async (id) => {
//   try {
//     const response = await dispatch(deleteServiceArea(id)).unwrap();
//     await dispatch(fetchTechnicianProfile(token));
//     showToastOnce(response.Message || "منطقه با موفقیت حذف شد", "success", TOAST_IDS.SUCCESS);
//   } catch (err) {
//     showToastOnce(`خطا در حذف منطقه: ${err?.Message || "خطای ناشناخته"}`, "error", TOAST_IDS.ERROR);
//   }
// };


//   const existingAreaIds =
//     profileData?.ServiceAreas?.map((area) => area.Id) || [];

//   const filteredAreas =
//     selectedCityName && Array.isArray(serviceAreas)
//       ? serviceAreas.filter((area) => area.CityName === selectedCityName)
//       : [];

//   if (profileLoading || loading)
//     return <p className="text-blue-600">در حال بارگذاری...</p>;

//   return (
//     <div className="p-6 bg-white rounded-lg shadow-md max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4 text-gray-800">مناطق کاری</h2>
//       <p className="text-sm text-gray-600 mb-4">
//         شهر مورد نظر را انتخاب کرده و مناطق کاری دلخواه خود را مشخص کنید.
//       </p>

//       <label className="block mb-2 font-semibold text-gray-700">شهر:</label>
//       <select
//         value={selectedCityName}
//         onChange={handleCityChange}
//         className="w-full p-2 border rounded mb-6"
//       >
//         <option value="" disabled>
//           انتخاب شهر
//         </option>
//         {cities.map((city) => (
//           <option key={city.Id} value={city.Name}>
//             {city.Name}
//           </option>
//         ))}
//       </select>

//       {selectedAreas.length > 0 && (
//         <div className="mb-6 p-4 border border-blue-200 bg-blue-50 rounded">
//           <h3 className="font-semibold text-blue-700 mb-2">
//             مناطق انتخاب‌شده:
//           </h3>
//           <ul className="list-disc list-inside text-blue-800 text-sm space-y-1">
//             {selectedAreas.map((id) => {
//               const area = serviceAreas.find((a) => a.Id === id);
//               return <li key={id}>{area?.Name}</li>;
//             })}
//           </ul>
//         </div>
//       )}

//       <div>
//         <label className="block mb-2 font-semibold text-gray-700">مناطق:</label>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
//           {filteredAreas.map((area) => {
//             const alreadySelected = existingAreaIds.includes(area.Id);
//             const isChecked = selectedAreas.includes(area.Id);

//             return (
//               <div
//                 key={area.Id}
//                 className={`p-3 border rounded-lg shadow-sm transition-all duration-150 flex items-start gap-3 ${
//                   alreadySelected
//                     ? "bg-gray-100 opacity-50 cursor-not-allowed"
//                     : isChecked
//                     ? "bg-blue-50 border-blue-400"
//                     : "hover:bg-gray-50"
//                 }`}
//               >
//                 <input
//                   type="checkbox"
//                   className="mt-1 accent-blue-600"
//                   checked={isChecked}
//                   disabled={alreadySelected}
//                   onChange={() => toggleArea(area.Id)}
//                 />
//                 <div className="text-sm">
//                   <p className="font-medium text-gray-800">{area.Name}</p>
//                   {alreadySelected && (
//                     <p className="text-green-600 text-xs mt-1">
//                       قبلاً انتخاب شده
//                     </p>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <button
//           onClick={handleSubmit}
//           className={`mt-2 w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-semibold transition ${
//             selectedAreas.length === 0
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//           disabled={selectedAreas.length === 0}
//         >
//           ✅ ثبت مناطق کاری
//         </button>
//       </div>

//       {profileData?.ServiceAreas?.length > 0 && (
//         <div className="mt-8">
//           <h3 className="text-lg font-semibold mb-3 text-gray-700">
//             مناطق کاری شما:
//           </h3>
//           <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//             {profileData.ServiceAreas.map((area) => (
//               <li
//                 key={area.Id}
//                 className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow-sm"
//               >
//                 <span className="text-gray-800">{area.Name}</span>
//                 <button
//                   onClick={() => handleDelete(area.Id)}
//                   className="text-red-600 hover:text-red-800 text-sm"
//                 >
//                   حذف ✖️
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ServiceAreaSelector;
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchServiceAreaList,
  addServiceArea,
  deleteServiceArea,
  clearServiceAreaMessage 
} from "../../redux/slices/serviceAreaSlice";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

const ServiceAreaSelector = () => {
  const dispatch = useDispatch();

  const {
    cities,
    areas: serviceAreas,
    loading,
    error,
    message,
  } = useSelector((state) => state.serviceArea);
  const {
    data: profileData,
    loading: profileLoading,
    error: profileError,
  } = useSelector((state) => state.profile);
  const token = useSelector((state) => state.auth.token);

  const [selectedCityName, setSelectedCityName] = useState("");
  const [selectedAreas, setSelectedAreas] = useState([]);

  useEffect(() => {
    dispatch(fetchServiceAreaList());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      showToastOnce(
        typeof error === "string" ? error : error.Message || "خطایی رخ داده است",
        "error",
        TOAST_IDS.ERROR
      );
      dispatch(clearServiceAreaMessage());
    }

    if (message) {
      showToastOnce(message, "success", TOAST_IDS.SUCCESS);
      dispatch(clearServiceAreaMessage());
    }

    if (profileError) {
      showToastOnce(profileError, "error", TOAST_IDS.ERROR);
    }
  }, [error, message, profileError, dispatch]);

  const handleCityChange = (e) => {
    setSelectedCityName(e.target.value);
    setSelectedAreas([]);
  };

  const toggleArea = (id) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    try {
      const payload = { ServiceAreaIds: selectedAreas };
      const response = await dispatch(addServiceArea({ ServiceAreaIds: selectedAreas })).unwrap();
      
      showToastOnce(response.Message || "مناطق با موفقیت اضافه شدند", "success", TOAST_IDS.SUCCESS);
      setSelectedAreas([]);
    } catch (err) {
      showToastOnce(`خطا در ثبت مناطق: ${err?.Message || "خطای ناشناخته"}`, "error", TOAST_IDS.ERROR);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await dispatch(deleteServiceArea(id)).unwrap();
      await dispatch(fetchTechnicianProfile(token));
      showToastOnce(response.Message || "منطقه با موفقیت حذف شد", "success", TOAST_IDS.SUCCESS);
    } catch (err) {
      showToastOnce(`خطا در حذف منطقه: ${err?.Message || "خطای ناشناخته"}`, "error", TOAST_IDS.ERROR);
    }
  };

  const existingAreaIds =
    profileData?.ServiceAreas?.map((area) => area.Id) || [];

  const filteredAreas =
    selectedCityName && Array.isArray(serviceAreas)
      ? serviceAreas.filter((area) => area.CityName === selectedCityName)
      : [];

  if (profileLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg font-medium">
            در حال بارگذاری...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 mb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            مناطق کاری
          </h1>
          <p className="text-blue-100 text-sm md:text-base">
            شهر مورد نظر را انتخاب کرده و مناطق کاری دلخواه خود را مشخص کنید
          </p>
        </div>
      </div>

      <div className="relative -mt-4 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* City Selection Card */}
          <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-slate-200/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold text-slate-800">انتخاب شهر</h2>
            </div>

            <div className="relative">
              <select
                value={selectedCityName}
                onChange={handleCityChange}
                className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-700 font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-300 appearance-none cursor-pointer hover:border-slate-300"
              >
                <option value="" disabled>
                  شهر مورد نظر را انتخاب کنید
                </option>
                {cities.map((city) => (
                  <option key={city.Id} value={city.Name}>
                    {city.Name}
                  </option>
                ))}
              </select>
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Selected Areas Preview */}
          {selectedAreas.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl p-6 mb-6 border-2 border-blue-200/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="font-bold text-blue-800">
                  مناطق انتخاب‌شده ({selectedAreas.length})
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedAreas.map((id) => {
                  const area = serviceAreas.find((a) => a.Id === id);
                  return (
                    <span
                      key={id}
                      className="bg-white text-blue-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm border border-blue-200"
                    >
                      {area?.Name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Areas Selection */}
          {selectedCityName && (
            <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-slate-200/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-800">انتخاب مناطق</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {filteredAreas.map((area, index) => {
                  const alreadySelected = existingAreaIds.includes(area.Id);
                  const isChecked = selectedAreas.includes(area.Id);

                  return (
                    <div
                      key={area.Id}
                      className={`group relative p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                        alreadySelected
                          ? "bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed"
                          : isChecked
                          ? "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300 shadow-lg scale-[1.02]"
                          : "bg-white border-slate-200 hover:border-blue-200 hover:shadow-md hover:scale-[1.01]"
                      }`}
                      onClick={() => !alreadySelected && toggleArea(area.Id)}
                      style={{
                        animationDelay: `${index * 50}ms`
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`relative w-5 h-5 mt-0.5 ${
                          alreadySelected ? 'opacity-50' : ''
                        }`}>
                          <input
                            type="checkbox"
                            className="w-5 h-5 text-blue-600 bg-white border-2 border-slate-300 rounded-md focus:ring-blue-500 focus:ring-2 transition-colors"
                            checked={isChecked}
                            disabled={alreadySelected}
                            onChange={() => toggleArea(area.Id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                          {isChecked && !alreadySelected && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-semibold text-sm ${
                            alreadySelected ? 'text-slate-500' : 'text-slate-800'
                          }`}>
                            {area.Name}
                          </p>
                          {alreadySelected && (
                            <div className="flex items-center gap-1 mt-1">
                              <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                              </svg>
                              <span className="text-xs text-green-600 font-medium">
                                انتخاب شده
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Submit Button */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <button
                  onClick={handleSubmit}
                  disabled={selectedAreas.length === 0}
                  className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-white transition-all duration-300 ${
                    selectedAreas.length === 0
                      ? "bg-slate-300 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    ثبت مناطق کاری ({selectedAreas.length})
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Current Service Areas */}
          {profileData?.ServiceAreas?.length > 0 && (
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-slate-200/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-800">
                  مناطق کاری فعلی ({profileData.ServiceAreas.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.ServiceAreas.map((area, index) => (
                  <div
                    key={area.Id}
                    className="group bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-4 border border-slate-200 hover:shadow-md transition-all duration-300"
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          </svg>
                        </div>
                        <span className="font-semibold text-slate-800">{area.Name}</span>
                      </div>
                      <button
                        onClick={() => handleDelete(area.Id)}
                        className="group-hover:scale-110 transition-transform duration-200 p-2 rounded-lg hover:bg-red-50 text-red-500 hover:text-red-600"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default ServiceAreaSelector;