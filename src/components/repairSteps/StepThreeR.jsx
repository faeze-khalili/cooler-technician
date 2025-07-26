import React, { useRef, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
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
import { toast } from "react-toastify";
import { FaMapLocationDot } from "react-icons/fa6";
import { TiTickOutline } from "react-icons/ti";

const schema = yup.object().shape({
  formatted_address: yup.string().required("آدرس الزامی است"),
  plateNumber: yup.string(),
  unitNumber: yup.string(),
  postCode: yup
    .string()
    .trim()
    .nullable()
    .notRequired()
    .test("is-numeric", "کد پستی فقط باید شامل عدد باشد", (value) => {
      if (!value) return true;
      return /^\d+$/.test(value); // فقط عدد
    })
    .test("length-10", "کد پستی باید دقیقا ۱۰ رقم باشد", (value) => {
      if (!value) return true;
      return value.length === 10;
    })
    .test("valid-pattern", "کد پستی معتبر نیست", (value) => {
      if (!value) return true;
      const invalidPatterns = [/^(.)\1{9}$/, /^0{10}$/, /^1{10}$/];
      return !invalidPatterns.some((p) => p.test(value));
    }),
});

const StepThreeR = ({ onNext, onPrevious, formData, updateFormData }) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markerLayer, setMarkerLayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [zone, setZone] = useState("");
  const [cityID, setCityID] = useState("");

  const defaultLocation = { lat: 35.6892, lng: 51.389 };

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      formatted_address: formData.formatted_address || "",
      plateNumber: formData.plateNumber || "",
      unitNumber: formData.unitNumber || "",
      postCode: formData.postCode || "",
    },
  });

  useEffect(() => {
    if (!mapRef.current) return;

    const vectorSource = new VectorSource();
    const vectorLayer = new VectorLayer({ source: vectorSource });

    const mapInstance = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new XYZ({
            url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          }),
        }),
        vectorLayer,
      ],
      view: new View({
        center: fromLonLat([defaultLocation.lng, defaultLocation.lat]),
        zoom: 13,
      }),
    });

    setMap(mapInstance);
    setMarkerLayer(vectorLayer);

    updateMarker(vectorSource, defaultLocation.lng, defaultLocation.lat);

    mapInstance.on("click", async (event) => {
      const [lng, lat] = toLonLat(event.coordinate);

      if (!isLocationInTehran(lat, lng)) {
        toast.warn("فقط لوکیشن‌های داخل تهران قابل انتخاب هستند.");
        return;
      }

      updateFormData("location", { lat, lng });
      await fetchAddress(lat, lng);
      updateMarker(vectorSource, lng, lat);
    });

    return () => {
      mapInstance.setTarget(null);
    };
  }, []);

  const isLocationInTehran = (lat, lng) => {
    return lat >= 35.5 && lat <= 35.85 && lng >= 51.0 && lng <= 51.8;
  };

  const getUserLocation = () => {
    if (!navigator.geolocation) {
      toast.error("موقعیت مکانی توسط مرورگر شما پشتیبانی نمی‌شود.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        if (userLat < 20 || userLat > 40 || userLng < 40 || userLng > 65) {
          toast.warn("لطفا فیلترشکن خود را خاموش کنید برای دریافت صحیح مکان.", {
            position: "top-center",
            autoClose: 8000,
            theme: "colored",
          });
          setLoading(false);
          return;
        }

        if (!isLocationInTehran(userLat, userLng)) {
          toast.warn("در حال حاضر فقط محدوده تهران قابل پذیرش است.", {
            position: "top-center",
            autoClose: 8000,
            theme: "colored",
          });
          setLoading(false);
          return;
        }

        if (map && markerLayer) {
          // انیمیشن حرکت به موقعیت جدید
          const view = map.getView();
          const currentCenter = view.getCenter();
          const newCenter = fromLonLat([userLng, userLat]);

          // انیمیشن pan به موقعیت جدید
          view.animate({
            center: newCenter,
            duration: 1000,
            easing: (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t), // easeInOutQuad
          });

          // انیمیشن zoom
          view.animate({
            zoom: 16,
            duration: 1000,
          });

          updateMarker(markerLayer.getSource(), userLng, userLat);
          updateFormData("location", { lat: userLat, lng: userLng });
          fetchAddress(userLat, userLng);
        }

        setLoading(false);
      },
      (err) => {
        console.warn("Error getting location:", err);
        toast.error(
          "دسترسی به موقعیت مکانی امکان‌پذیر نیست. لطفاً تنظیمات مرورگر را بررسی کنید.",
          {
            position: "top-center",
            autoClose: 8000,
            theme: "colored",
          }
        );
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const updateMarker = (vectorSource, lng, lat) => {
    vectorSource.clear();
    const marker = new Feature({
      geometry: new Point(fromLonLat([lng, lat])),
    });

    marker.setStyle(
      new Style({
        image: new Icon({
          anchor: [0.5, 1],
          src: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
          scale: 0.08,
        }),
      })
    );

    vectorSource.addFeature(marker);
  };

  const fetchAddress = async (lat, lng) => {
    if (!lat || !lng) return;
    setLoading(true);
    setError(null);

    try {
      const response = await Api.get(
        `${API_BASE_URL}/Customer/address-format?lat=${lat}&lng=${lng}`
      );
      const data = response.data;

      if (!data?.formatted_address) throw new Error("آدرس معتبر نیست");

      const formattedAddress = `${data.city}, ${data.state}, ${data.formatted_address}`;
      updateFormData("address", formattedAddress);
      updateFormData("zone", data.municipality_zone);
      updateFormData("CityId", data.city);
      updateFormData("LocationId", data.LocationId);
      console.log("Received address data:", formattedAddress);
      setValue("formatted_address", formattedAddress);
      setZone(data.municipality_zone);
      setCityID(data.city);
    } catch (err) {
      setError("خطا در دریافت آدرس");
      updateFormData("address", "خطا در دریافت آدرس");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (values) => {
    const addressParts = [values.formatted_address];
    if (values.plateNumber) addressParts.push(`پلاک ${values.plateNumber}`);
    if (values.unitNumber) addressParts.push(`واحد ${values.unitNumber}`);
    if (values.postCode) addressParts.push(`کد پستی ${values.postCode}`);

    const fullAddress = addressParts.join(" ");

    updateFormData("plateNumber", values.plateNumber);
    updateFormData("unitNumber", values.unitNumber);
    updateFormData("postCode", values.postCode);
    updateFormData("address", values.formatted_address);
    updateFormData("fullAddress", fullAddress);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen pb-10">
      <div className="flex-grow overflow-y-auto">
        {/* کانتینر نقشه */}
        <div className="relative">
          <div
            ref={mapRef}
            className="rounded-lg overflow-hidden shadow-md shadow-blue-100 lg:h-28"
            style={{ height: "200px", width: "100%" }}
          ></div>

          {/* دکمه موقعیت مکانی داخل نقشه */}
          <div className="absolute bottom-3 left-3 z-[1000]">
            <div className="flex flex-col items-center gap-2">
              {/* تولتیپ همیشه قابل دیدن */}
              <div className="bg-blue-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap relative animate-fade-in">
                دریافت موقعیت مکانی
                <div
                  className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 
               border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-900"
                ></div>
              </div>

              {/* دکمه */}
              <button
                type="button"
                className={`
                  w-10 h-10 rounded-full shadow-lg transition-all duration-300 
                  flex items-center justify-center
                  ${
                    loading
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-white hover:bg-blue-50 hover:shadow-xl active:scale-95 cursor-pointer"
                  }
                `}
                disabled={loading}
                onClick={getUserLocation}
              >
                <FaMapLocationDot
                  className={`
                    text-lg transition-all duration-300
                    ${
                      loading
                        ? "text-gray-400 animate-pulse"
                        : "text-blue-600 hover:text-blue-800"
                    }
                  `}
                />
              </button>
            </div>
          </div>

          {/* نمایش وضعیت لودینگ */}
          {loading && (
            <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center z-[999]">
              <div className="bg-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                <span className="text-sm text-gray-700">
                  در حال دریافت موقعیت...
                </span>
              </div>
            </div>
          )}
        </div>

        {loading && (
          <div className="text-center text-blue-600 mt-2">
            در حال دریافت موقعیت مکانی...
          </div>
        )}

        {/* <div className="flex justify-center">
          <div
            ref={mapRef}
            className="rounded-lg overflow-hidden shadow-md shadow-blue-100 lg:h-28"
            style={{ height: "200px", width: "100%" }}
          ></div>
        </div> */}

        {error && <div className="text-center text-red-500 mt-2">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-4">
            <Controller
              control={control}
              name="formatted_address"
              render={({ field }) => {
                const realValue = field.value ?? "";
                const displayValue = loading
                  ? "در حال دریافت آدرس..."
                  : realValue;

                return (
                  <InputComponent
                    isTextarea
                    {...field}
                    label="آدرس * :"
                    //value={displayValue}
                    //error={errors.formatted_address?.message}
                    // touched={touchedFields.address}
                  />
                );
              }}
            />
          </div>

          {/* سه فیلد پلاک، واحد و کد پستی در یک ردیف */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="col-span-1">
              <Controller
                control={control}
                name="plateNumber"
                render={({ field }) => (
                  <InputComponent
                    {...field}
                    label="پلاک:"
                    placeholder="123"
                    error={errors.plateNumber?.message}
                    touched={touchedFields.plateNumber}
                  />
                )}
              />
            </div>

            <div className="col-span-1">
              <Controller
                control={control}
                name="unitNumber"
                render={({ field }) => (
                  <InputComponent
                    {...field}
                    label="واحد:"
                    placeholder="1"
                    error={errors.unitNumber?.message}
                    touched={touchedFields.unitNumber}
                  />
                )}
              />
            </div>

            <div className="col-span-1">
              <Controller
                control={control}
                name="postCode"
                render={({ field }) => (
                  <InputComponent
                    {...field}
                    label="کد پستی:"
                    placeholder="1234567890"
                    maxLength="10"
                    type="tel" // 👈 برای محدود کردن به عدد
                    inputMode="numeric" // 👈 نمایش کیبورد عددی در موبایل
                    pattern="[0-9]*" // 👈 جلوگیری از وارد کردن حروف
                    error={errors.postCode?.message}
                    touched={touchedFields.postCode}
                  />
                )}
              />
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-3 mb-4">
            <p className="text-primary-blue text-sm flex items-start">
              <TiTickOutline className="inline-block ml-2 text-secondary text-lg flex-shrink-0 mt-0.5" />
              <span>
                لطفا آدرس با دقت وارد شود، شامل خیابان-کوچه-پلاک-واحد
                <br />
                <span className="text-gray-600 text-xs">
                  کد پستی اختیاری است و باید 10 رقم باشد
                </span>
              </span>
            </p>
          </div>

          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3">
            <Button className="rounded w-full" type="submit">
              مرحله بعد <FaArrowLeft />
            </Button>

            <a
              onClick={onPrevious}
              role="button"
              className="rounded w-full text-gray-500 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <FaArrowRight /> مرحله قبل
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StepThreeR;
