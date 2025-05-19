// src/pages/CourierLogin.jsx
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginCourier } from "../../redux/auth/authThunks";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import repairman from "../../assets/img/delivery.png";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import RulesModal from "../../pages/rules/RulesModal";

const CourierLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const formikRef = useRef();
  const { status, error, user } = useSelector((state) => state.auth);
  const [showRules, setShowRules] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (status === "succeeded" && user?.token) {
      toast.success(user.message || "ورود موفق بود");
      formikRef.current?.resetForm();
      navigate("/delivery-dashboard");
    } else if (status === "failed") {
      toast.error(error || "خطا در ورود");
    }
  }, [status, user, error, navigate]);

  const initialValues = {
    username: "",
    password: "",
    acceptTerms: false,
  };

  const validationSchema = Yup.object({
    username: Yup.string()
      .required("شماره تلفن الزامی است")
      .matches(/^09\d{9}$/, "شماره تلفن معتبر نیست"),
    password: Yup.string().required("رمز عبور الزامی است"),
    acceptTerms: Yup.boolean().oneOf([true], "پذیرش قوانین الزامی است"),
  });

  const handleSubmit = async (values, { setSubmitting, validateForm }) => {
    if (status === "loading") return;

    const errors = await validateForm();

    if (errors.acceptTerms) {
      toast.error(errors.acceptTerms);
      setSubmitting(false);
      return;
    }

    dispatch(loginCourier(values));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 lg:p-8 border border-gray-200">
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-4">
          ورود به حساب کاربری تحویل‌دهندگان
        </h1>
        <img
          src={repairman}
          alt="Login"
          className="mb-6 w-32 h-32 object-cover rounded-full sm:w-48 sm:h-48 border-4 border-primary-blue mx-auto"
          loading="lazy"
        />
        <Formik
          innerRef={formikRef}
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, actions) => handleSubmit(values, actions)}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  نام کاربری (تلفن همراه)
                </label>
                <Field
                  name="username"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-red-600 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  رمز عبور
                </label>
                <div className="relative">
                  <Field
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="off"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute top-3 left-3 text-gray-500"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-600 text-sm"
                />
              </div>

              <div className="flex items-start gap-2 mt-4">
                <Field
                  type="checkbox"
                  name="acceptTerms"
                  className="mt-1 w-4 h-4 accent-blue-600"
                />
                <div className="text-sm text-gray-600">
                  با ورود به سامانه، شما با{" "}
                  <button
                    type="button"
                    className="text-blue-600 underline hover:text-blue-800"
                    onClick={() => setShowRules(true)}
                  >
                    قوانین و مقررات
                  </button>{" "}
                  موافقت می‌کنید.
                  <RulesModal
                    isOpen={showRules}
                    onClose={() => setShowRules(false)}
                  />
                </div>
              </div>

              <ErrorMessage
                name="acceptTerms"
                component="div"
                className="text-sm text-red-600"
              />

              {status === "failed" && (
                <div className="text-sm text-red-600">{error}</div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || status === "loading"}
                className="w-full px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
              >
                {status === "loading" ? "در حال ورود..." : "ورود"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CourierLogin;
