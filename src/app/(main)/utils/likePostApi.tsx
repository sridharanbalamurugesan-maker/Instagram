import { axiosPost, axiosPut } from "./Api";

export const likePost=async(postId:unknown)=>{
    let data;
    try {
      const data = await axiosPut(`/post/like/${postId}`,{});
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}