import { axiosPost } from "./Api";

export const forgotPass=async(payload:unknown)=>{
    let data;
    try {
        data=await axiosPost('/api/forgot-password',payload);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}
export const resetPassword=async(token:unknown,password:unknown)=>{
    let data;
    try {
        data=await axiosPost(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/reset-password/${token}`,{password});
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}