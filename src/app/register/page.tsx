"use client"
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { RegisterUser } from "../(main)/utils/RegisterApi";
import { failureLoader, successLoader } from "../(main)/utils/utils";
import { useRouter } from "next/navigation";

interface Register{
    email:string,
    password:string,
    name:string,
    mobile:string,
}
export default function Register(){

    const router=useRouter();

   const initialValue:Register={
    email:"",
    password:"",
    name:"",
    mobile:"",
   }
   const validationSchema=Yup.object({
        name:Yup.string().required("Name is required"),
        email:Yup.string().email().required("Enter the mail"),
        mobile:Yup.string().matches(/^[0-9]{10}$/).required("Enter the mobile number"),
        password:Yup.string().min(3).max(10).required("Enter the password"),
   })
   const handleSubmit=async(values:Register,{ resetForm }: any)=>{
    try {
        const response=await RegisterUser(values);
    console.log("res",response);
    if(response.success){
        successLoader(response.message)
        resetForm();
        router.push('/login');
    }
    else{
        failureLoader(response.message);
    }
    } catch (error:any) {
        failureLoader(error.message)
    }
    
   }
    return (<>
    <Formik
    initialValues={initialValue}
    validationSchema={validationSchema}
    onSubmit={handleSubmit}>
       <Form className="min-h-screen bg-[#fafafa] flex items-center justify-center">
  <div className="w-full max-w-sm">

    <div className="bg-white border border-gray-300 px-10 py-8">

      <h1 className="text-5xl text-center font-serif mb-8">
        Instagram
      </h1>

      <p className="text-center text-gray-500 text-sm font-semibold mb-6">
        Sign up to see photos and videos from your friends.
      </p>

      <div className="space-y-3">

        <div>
          <Field
            type="text"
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
          <Field
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded text-sm outline-none focus:border-gray-400"
          />
          <ErrorMessage
            name="name"
            component="div"
            className="text-red-500 text-xs mt-1"
          />
        </div>

        <div>
          <Field
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded text-sm outline-none focus:border-gray-400"
          />
          <ErrorMessage
            name="mobile"
            component="div"
            className="text-red-500 text-xs mt-1"
          />
        </div>

        <div>
          <Field
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded text-sm outline-none focus:border-gray-400"
          />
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
          Sign Up
        </button>

      </div>
      <div className="bg-white border border-gray-300 mt-3 py-5 text-center">
      <p className="text-sm">
        Have an account?{"  "}
        <a
          href="/login"
          className="text-[#0095f6] font-semibold"
        >
          Log in
        </a>
      </p>
    </div>

    </div>
  </div>
</Form>
    </Formik>
    
   
    </>)
}
 