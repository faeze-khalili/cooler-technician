// src/pages/CourierLogin.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginCourier } from "../../redux/auth/authThunks";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import repairman from "../../assets/img/delivery.png";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import {Input} from "../../pages/dashboard/FormikInput";

const getDashboardPath = (role) => {
  switch (role) {
    case "delivery":
      return "/delivery-dashboard";
    default:
      return "/";
  }
};

const CourierLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, role, isAuthenticated } = useAuth();
  const { status, error, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!loading && isAuthenticated && role === "delivery") {
      toast.info("🔁 شما قبلاً وارد شده‌اید.");
      navigate(getDashboardPath(role), { replace: true });
    }
  }, [loading, isAuthenticated, role, navigate]);

  useEffect(() => {
    console.log("User object after login:", user);
    if (status === "succeeded" && user?.token) {
      toast.success(user.message || "ورود موفق بود");
      navigate(getDashboardPath(user.role), { replace: true });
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
    const errors = await validateForm();

    if (errors.acceptTerms) {
      toast.error(errors.acceptTerms); // 🚨 ارور با Toast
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
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, actions) => handleSubmit(values, actions)}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
             <Input name="username" label="نام کاربری (تلفن همراه)" />
             <Input name="password" label="رمز عبور" type="password" />

              <div className="flex items-center gap-2 mt-4">
                <Field
                  type="checkbox"
                  name="acceptTerms"
                  className="w-4 h-4 accent-blue-600"
                />
                <label className="text-gray-700 text-sm">
                  با{" "}
                  <a
                    href="/terms-and-conditions"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    شرایط و قوانین
                  </a>{" "}
                  موافقم.
                </label>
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
