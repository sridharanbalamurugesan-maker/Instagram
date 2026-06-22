import { axiosGet, axiosPost } from "./Api";

export const postComment=async(postId:unknown,payload:unknown)=>{
    let data;
    try {
        data=await axiosPost(`/comment/create-comment/${postId}`,payload);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}
export  const getComments=async(postId:unknown)=>{
    let data;
    try {
        data=await axiosGet(`/comment/get-comments/${postId}`);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}