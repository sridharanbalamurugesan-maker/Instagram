import { axiosGet } from "./Api";

export const validateToken=async(token:any)=>{
    let data;
    try {
        data=await axiosGet(`/api/validate-reset-token/${token}`);
        return data?.data;
    } catch (error:any){
        return error?.response?.data
    }
}