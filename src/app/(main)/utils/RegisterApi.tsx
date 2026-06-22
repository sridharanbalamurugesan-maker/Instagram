import { axiosPost } from "./Api";

export const RegisterUser=async(payload:unknown)=>{
    let data;
    try {
        data=await axiosPost('/register/create-user',payload);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}