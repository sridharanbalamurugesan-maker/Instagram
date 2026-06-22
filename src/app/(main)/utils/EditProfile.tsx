import { axiosGet, axiosPost } from "./Api";

export const editProfile=async(payload:unknown)=>{
let data;
    try {
        data=await axiosPost('/edit/edit-profile',payload);
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}
export const profileData=async()=>{
    let data;
    try {
        data=await axiosGet('/edit/profile-data');
        return data?.data;
    } catch (error:any) {
        return error?.response?.data;
    }
}