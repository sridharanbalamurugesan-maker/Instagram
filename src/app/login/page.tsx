"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { LoginUsers } from "../(main)/utils/loginApi";
import { failureLoader, setLoginData, successLoader } from "../(main)/utils/utils";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false); 

  const initialValues: LoginForm = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email")
      .required("Enter your email"),

    password: Yup.string()
      .min(3, "Minimum 3 characters")
      .required("Enter your password"),
  });

  const handleSubmit = async (values: LoginForm) => {
    console.log(values);
    try {
         const response = await LoginUsers(values);
    localStorage.setItem("token", response.token);
    console.log("response",response);
     if(response.success){
        successLoader(response.message);
        setLoginData(response.data);
        router.push("/home");
     }
     else{
        failureLoader(response.message);
     }
    } catch (error:any) {
      failureLoader(error.message)   
    }
    
  };

  const ForgotPassword = () => {
    router.push("/forgot-password");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">


        <div className="bg-white border border-gray-300 px-10 py-8">

        
          <h1 className="text-5xl text-center font-serif mb-8">
            Instagram
          </h1>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-3">

            
              <div>
                <Field
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded text-sm outline-none focus:border-gray-400"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

            
              <div>
                <div className="relative">
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="w-full border border-gray-300 bg-gray-50 px-3 py-2 pr-10 rounded text-sm outline-none focus:border-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? (<FaEyeSlash size={16} />):(<FaEye size={16} />)}
                  </button>
                </div>

                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold py-2 rounded-lg transition"
              >
                Log in
              </button>

            </Form>
          </Formik>


         <div className="text-right mt-2">
                <h4 className="text-blue-600 text-sm cursor-pointer hover:underline" onClick={ForgotPassword}>
                    Forgot password?
                </h4>
                </div>

        </div>

        <div className="bg-white border border-gray-300 mt-3 py-5 text-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <span
              onClick={() => router.push("/register")}
              className="text-[#0095f6] font-semibold cursor-pointer"
            >
              Sign up
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}

