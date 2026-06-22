import { axiosGet } from "./Api";

export const getAllReels=async()=>{
 let data;
 try {
    data=await axiosGet('/api/get-all-reels');
    return data?.data;
 } catch (error:any) {
    return error?.response?.data;
 }
}