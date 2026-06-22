import { axiosGet, axiosPost } from "./Api";

export const getAllUsers=async()=>{
    let data;
    try {
        data=await axiosGet('/api/get-all-users');
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}

export const followUser = async (id: string) => {
    let data;
    try {
        data= await axiosPost(`/api/follow/${id}`,{});
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    } 
};

export const unfollowUser = async (id: string) => {
    let data;
    try {
        data=await axiosPost(`/profile/unfollow/${id}`,{});
        return data?.data;
    }  catch (error:any) {
        return error?.response?.data;
    } 
    
};
