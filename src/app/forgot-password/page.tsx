"use client";

import { useEffect, useState } from "react";
import { getLoginData, successLoader } from "../(main)/utils/utils";
import { useRouter } from "next/navigation";
import { forgotPass } from "../(main)/utils/forgotPasswordApi";

export default function ForgotPage(){
    const [email,setEmail]=useState<string>('');
    // const [user, setUser] = useState<any>(null);
    const router=useRouter();
    // useEffect(()=>{
    //     const loginUser=getLoginData();
    //     setUser(loginUser);
    // },[])
    const handleSubmit=async(e:any)=>{
        e.preventDefault();
         if (!email.trim()) {
         alert("Please enter your email");
         return;
          }
          const payload={
            email:email
          }
    const response=await forgotPass(payload);
    console.log("forgotPassword",response);
    if(response.success){
            successLoader(response.message);
    }
            setEmail("");

    };
    const handleClick=()=>{
        // if(user){
        //     router.push('/home')
        // }
        // else{
        //     router.push('/login');
        // }
        router.push('/login');
    };
    return(
   <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <form
    onSubmit={handleSubmit}
    className="w-full max-w-md bg-white border rounded-xl shadow-md p-8"
  >
    <h2 className="text-4xl font-bold text-center mb-8">
      Forgot Password
    </h2>

    <div className="mb-6">
      <label className="block text-sm font-medium mb-2">
        Email
      </label>

      <input
        type="email"
        value={email}
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
      />
    </div>

    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition mb-4 cursor-pointer"
    >
      Send Reset Link
    </button>

    <button
      type="button"
      onClick={handleClick}
      className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition cursor-pointer"
    >
      {/* {user ? "Home" : "Login"} */}
      Login
    </button>
  </form>
</div>
    )
}