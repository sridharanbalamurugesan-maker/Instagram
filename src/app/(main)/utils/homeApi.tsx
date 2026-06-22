import { axiosGet } from "./Api";

export const fetchHomeData = async (page = 1,limit = 5) => {
  try {
    const response = await axiosGet(`/api/home-data?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};