import { axiosGet, axiosPost } from "./Api";

export const getFollowers=async()=>{
    let data;
    try {
        data=await axiosGet('api/get-followers');
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}

export const unfollowUser = async (id: string) => {
    let data;
    try {
        data=await axiosPost(`/api/unfollow/${id}`,{});
        return data?.data;
    }  catch (error:any) {
        return error?.response?.data;
    } 
    
};
export const getFollowing=async()=>{
    let data;
    try {
        data=await axiosGet('api/get-following');
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}
