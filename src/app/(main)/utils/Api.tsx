import axios from 'axios'

const api=axios.create({
    baseURL:process.env.NEXT_PUBLIC_API_BASE_URL
})
// console.log("BASE URL:", process.env.NEXT_PUBLIC_API_BASE_URL);

api.interceptors.request.use((req)=>{
    const token=localStorage.getItem("token");
    if(token){
        req.headers.Authorization=`Bearer ${token}`;
    }
    return req;
});
api.interceptors.response.use((res)=>res,(error)=>{
    console.log("INTERCEPTOR ERROR:", error.response);
    if(error.response&&error.response.status===401){
        localStorage.removeItem("token");
        window.location.href="/login"
    }
    return Promise.reject(error);
})


export const axiosGet=(url:string)=>{
    return api.get(url);
}

export const axiosPost=(url:string,payload:unknown)=>{
    return api.post(url,payload);
}

export const axiosPut=(url:string,payload:unknown)=>{
    return api.put(url,payload);
}

export const axiosDelete=(url:string)=>{
    return api.delete(url);
}