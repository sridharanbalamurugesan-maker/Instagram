import { axiosPost } from "./Api";

export const LoginUsers=async(payload:unknown)=>{
    let data;
    try {
        data=await axiosPost('/api/login',payload);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}