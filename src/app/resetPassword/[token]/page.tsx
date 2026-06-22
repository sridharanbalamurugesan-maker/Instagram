"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { failureLoader, successLoader } from "../../(main)/utils/utils";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { validateToken } from "@/app/(main)/utils/resetApi";
import { resetPassword } from "@/app/(main)/utils/forgotPasswordApi";

interface ResetPasswordForm {
  password: string;
  confirmPassword: string;
}

export default function ResetPassword() {
  const { token } = useParams();
  const router = useRouter();
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    const response = await validateToken(token);
    console.log("token response",response);
    if (!response.success) {
      failureLoader(response.message);

      setTimeout(() => {
        router.push("/login");
      }, 1500);

      return;
    }

    setIsValid(true);
  };

  const initialValues: ResetPasswordForm = {
    password: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object({
    password: Yup.string()
      .min(4, "Password must be at least 4 characters")
      .max(15, "Password must not exceed 15 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf(
        [Yup.ref("password")],
        "Passwords do not match"
      )
      .required("Confirm Password is required"),
  });

  const handleSubmit = async (
    values: ResetPasswordForm,
    { resetForm }: any
  ) => {
    const response = await resetPassword(
      token,
      values.password
    );

    if (response?.success) {
      successLoader("Password reset successfully");

      resetForm();

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } else {
      failureLoader(response.message);
    }
  };

  if (!isValid) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-lg font-semibold">
          Checking reset link...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <Formik
    initialValues={initialValues}
    validationSchema={validationSchema}
    onSubmit={handleSubmit}
  >
    <Form className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-4xl font-bold text-center mb-8">
        Reset Password
      </h2>

      {/* New Password */}
      <div className="mb-5">
        <Field
          type="password"
          name="password"
          placeholder="New Password"
          className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <ErrorMessage
          name="password"
          component="div"
          className="text-red-500 text-sm mt-2"
        />
      </div>

      {/* Confirm Password */}
      <div className="mb-6">
        <Field
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <ErrorMessage
          name="confirmPassword"
          component="div"
          className="text-red-500 text-sm mt-2"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition duration-200"
      >
        Reset Password
      </button>
    </Form>
  </Formik>
</div>
  );
}