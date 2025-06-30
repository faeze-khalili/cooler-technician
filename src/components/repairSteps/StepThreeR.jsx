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
    formState: { errors, touchedFields },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      formatted_address: formData.formatted_address || "",
      plateNumber: formData.plateNumber || "",
      unitNumber: formData.unitNumber || "",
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
    return lat >= 35.5 && lat <= 35.9 && lng >= 51.2 && lng <= 51.6;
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
          map.getView().setCenter(fromLonLat([userLng, userLat]));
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
    const fullAddress = `${values.formatted_address} پلاک ${values.plateNumber} واحد ${values.unitNumber}`;
    updateFormData("plateNumber", values.plateNumber);
    updateFormData("unitNumber", values.unitNumber);
    updateFormData("address", values.formatted_address);
    updateFormData("fullAddress", fullAddress);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-xl lg:mt-[-20px] mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <div className="flex justify-center">
          <div
            ref={mapRef}
            className="rounded-lg overflow-hidden shadow-md shadow-blue-100 lg:h-28"
            style={{ height: "200px", width: "100%" }}
          ></div>
        </div>

        {loading && (
          <div className="text-center text-blue-600 mt-2">
            در حال دریافت موقعیت مکانی...
          </div>
        )}

        <div className="flex justify-center my-4 lg:mt-[-40px]">
          <Button
            type="button"
            className="group bg-blue-50 text-base !px-2 !py-1 relative flex items-center justify-start rounded-full border-2 text-blue-900 border-blue-900 hover:bg-blue-900 hover:text-white transition-all duration-300 overflow-hidden min-w-[2rem] max-w-[12rem]"
            disabled={loading}
            onClick={getUserLocation}
          >
            <FaMapLocationDot className="text-base text-secondary transition-all duration-300" />
            <span
              className={`
    ml-2 whitespace-nowrap overflow-hidden transition-all duration-500 ease-in-out
    opacity-100 max-w-xs
    md:opacity-0 md:max-w-0 md:group-hover:max-w-xs md:group-hover:opacity-100
    text-base font-thin
  `}
            >
              دریافت موقعیت مکانی
            </span>
          </Button>
        </div>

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
                    label="آدرس:"
                    value={displayValue}
                    error={errors.formatted_address?.message}
                    // touched={touchedFields.address}
                  />
                );
              }}
            />
          </div>

          <div className="flex gap-2 mt-[-40px] mb-4">
            <div className="w-full">
              <Controller
                control={control}
                name="plateNumber"
                render={({ field }) => (
                  <InputComponent
                    {...field}
                    label="شماره پلاک:"
                    error={errors.plateNumber?.message}
                    touched={touchedFields.plateNumber}
                  />
                )}
              />
            </div>

            <div className="w-full">
              <Controller
                control={control}
                name="unitNumber"
                render={({ field }) => (
                  <InputComponent
                    {...field}
                    label="شماره واحد:"
                    error={errors.unitNumber?.message}
                    touched={touchedFields.unitNumber}
                  />
                )}
              />
            </div>
          </div>
          <p className="text-primary-blue text-sm mx-4">
            <TiTickOutline className="inline-block mx-2 text-secondary text-lg" />
            لطفا آدرس با دقت وارد شود، شامل خیابان-کوچه-پلاک-واحد
          </p>

          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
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
