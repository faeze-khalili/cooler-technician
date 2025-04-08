import React, { useRef, useEffect, useState } from "react";
import "ol/ol.css"; // استایل OpenLayers
import { Map, View } from "ol";
import TileLayer from "ol/layer/Tile";
import XYZ from "ol/source/XYZ";
import { fromLonLat, toLonLat } from "ol/proj";
import { Feature } from "ol";
import { Point } from "ol/geom";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import Style from "ol/style/Style";
import Icon from "ol/style/Icon";
import InputComponent from "../registerStep/InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";

const StepThreeR = ({ onNext, onPrevious, formData, updateFormData }) => {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markerLayer, setMarkerLayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [zone, setZone] = useState(""); // استیت برای ذخیره ناحیه
  const [cityID, setCityID] = useState(""); // استیت برای ذخیره شهر

  // مقدار اولیه (مختصات تهران اگر مقدار نداشت)
  const defaultLocation = { lat: 35.6892, lng: 51.389 };
  const location = formData.location || defaultLocation;

  useEffect(() => {
    if (!mapRef.current) return;

    const newMap = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new XYZ({
            url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          }),
        }),
      ],
      view: new View({
        center: fromLonLat([location.lng, location.lat]),
        zoom: 13,
      }),
    });

    // ایجاد یک لایه برای نمایش Marker
    const vectorSource = new VectorSource();
    const vectorLayer = new VectorLayer({ source: vectorSource });
    newMap.addLayer(vectorLayer);
    setMarkerLayer(vectorLayer);

    // تنظیم مقدار نقشه در State
    setMap(newMap);

    // رویداد کلیک روی نقشه
    newMap.on("click", async (event) => {
      const [lng, lat] = toLonLat(event.coordinate);
      console.log(" مختصات انتخاب‌شده:", { lat, lng });

      updateFormData("LocationId", { lat, lng });
      await fetchAddress(lat, lng);
      updateMarker(vectorSource, lng, lat);
    });

    return () => newMap.setTarget(null);
  }, []);

  // اضافه کردن `Marker` روی نقشه
  const updateMarker = (vectorSource, lng, lat) => {
    vectorSource.clear(); // حذف Marker قبلی

    const marker = new Feature({
      geometry: new Point(fromLonLat([lng, lat])),
    });

    marker.setStyle(
      new Style({
        image: new Icon({
          anchor: [0.5, 1],
          src: "https://cdn-icons-png.flaticon.com/512/684/684908.png", // لینک آیکن مکان‌یاب
          scale: 0.08,
        }),
      })
    );

    vectorSource.addFeature(marker);
  };

  // دریافت آدرس از API براساس مختصات
  const fetchAddress = async (lat, lng) => {
    if (!lat || !lng) return;
    setLoading(true);
    setError(null);

    try {
      const response = await Api.get(
        `${API_BASE_URL}/CustomerApi/address-format?lat=${lat}&lng=${lng}`
      );
      console.log("🔍 داده دریافتی از API:", response.data);

      const addressData = response.data;
      if (!addressData || !addressData.address) {
        throw new Error("آدرس معتبر دریافت نشد");
      }

      const formattedAddress = `${addressData.city} ,${addressData.state} ,${addressData.address}`;
      const ZoneSelected = addressData.municipality_zone;
      const citySelected = addressData.city;
      const locationId = addressData.LocationId;

      console.log("✅ آدرس نهایی:", formattedAddress);
      console.log("✅ ناحیه انتخاب‌شده:", ZoneSelected);
      console.log("✅ LocationId دریافت شد:", locationId);
      console.log("✅ شماره پلاک", citySelected);
      console.log("✅ شماره واحد", citySelected);

      updateFormData("address", formattedAddress);
      updateFormData("zone", ZoneSelected);
      updateFormData("CityId", citySelected);
      updateFormData("LocationId", locationId);

      setZone(ZoneSelected);
      setCityID(citySelected);
    } catch (error) {
      console.error("❌ خطا در دریافت آدرس:", error);
      setError("خطا در دریافت آدرس");
      updateFormData("address", "خطا در دریافت آدرس");
    } finally {
      setLoading(false);
    }
  };

  const updateFullAddress = (field, value) => {
    const newFormData = { ...formData, [field]: value };
    const { address, plateNumber, unitNumber } = newFormData;
    const fullAddress = `${address || ""} پلاک ${plateNumber || ""} واحد ${
      unitNumber || ""
    }`;
    updateFormData("fullAddress", fullAddress);
    updateFormData(field, value);
  };

  const handleNextStep = () => {
    if (
      !formData.address ||
      !formData.location?.lat ||
      !formData.location?.lng ||
      !formData.plateNumber ||
      !formData.unitNumber
    ) {
      alert("لطفاً یک موقعیت و آدرس معتبر انتخاب کنید.");
      return;
    }
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        {/* نقشه */}
        <div className="flex justify-center">
          <div
            ref={mapRef}
            className="rounded-lg overflow-hidden shadow-md"
            style={{ height: "250px", width: "100%" }}
          ></div>
        </div>

        {/* آدرس */}
        <div className="mt-4">
          {/* <label className="block text-gray-600 mb-2">آدرس:</label> */}
          <InputComponent
            isTextarea={true}
            value={
              loading
                ? "در حال دریافت آدرس..."
                : formData.address || "آدرس یافت نشد"
            }
            label="آدرس:"
            onChange={(e) => {
              updateFormData("address", e.target.value);
              updateFullAddress("address", e.target.value);
            }}
            className="h-20"
          />
        </div>

        <div className="flex flex-row items-center justify-between mt-4 gap-10">
          <div className="mt-2">
            <InputComponent
              value={formData.plateNumber || ""}
              label="شماره پلاک:"
              className="w-full"
              onChange={(e) => updateFullAddress("plateNumber", e.target.value)}
              placeholder="مثلاً ۱۲۳"
            />
          </div>

          <div className="mt-2">
            <InputComponent
              value={formData.unitNumber || ""}
              label="شماره واحد:"
              className="w-full"
              onChange={(e) => updateFullAddress("unitNumber", e.target.value)}
              placeholder="مثلاً ۴"
            />
          </div>
        </div>

        <div className="flex flex-row items-center justify-between mt-4">
          {/* مختصات */}
          <p className="font-bold text-blue-900">
            ناحیه انتخاب شده: {zone || "نامشخص"}
          </p>
          <p className="font-bold text-blue-900">
            شهر انتخاب شده: {cityID || "نامشخص"}
          </p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* دکمه‌های کنترل */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
          <Button className="rounded w-full " onClick={handleNextStep}>
            مرحله بعد
            <FaArrowLeft />
          </Button>
          {/* <Button className="rounded w-full" onClick={onPrevious}>
          <FaArrowRight />
          مرحله قبل
        </Button> */}
          <a
            onClick={onPrevious}
            role="button"
            className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
          >
            <FaArrowRight />
            مرحله قبل
          </a>
        </div>
      </div>
    </div>
  );
};

export default StepThreeR;
