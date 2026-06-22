import { axiosPost } from "./Api";

export const createPost=async(payload:unknown)=>{
    let data;
    try {
        data=await axiosPost('/post/create-post',payload);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}