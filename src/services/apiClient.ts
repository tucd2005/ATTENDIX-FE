import axios, { AxiosError, AxiosResponse } from "axios";

interface ApiError{
    message: string;
    status?: number;
    data?: any
}

const apiClient = axios.create({
    baseURL: "http://localhost:8888/api",
    headers: {
        "Content-Type": "application/json",
    },
});

const handleApiError = (error: unknown): ApiError => {
    if(error instanceof AxiosError){
        const response = error.response;
        if(response){
            return {
                message: response.data?.message || "Co loi xay ra",
                status: response.status,
                data: response.data,
            };
        }
        return {
            message: "Khong the ket noi den server. Vui long kiem tra ket noi mang",
        };
    }
    return {
        message: "Da xay ra loi khong xac dinh. vui long thu lai sau",
    };
};

let isRefreshing = false; 
let refeshSubcribers: Array<(token: string) => void> = [];

function subscribeTokenRefresh(cb: (token: string) => void) {
    refeshSubcribers.push(cb);
}
function onRefreshed(token: string){
    refeshSubcribers.forEach((cb) => cb(token));
    refeshSubcribers = []
}

apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: AxiosError) => {
        const originalRequest: any = error.config;

        if(error.response?.status === 401 && !originalRequest._retry && localStorage.getItem("refreshToken")) {
            originalRequest._retry = true;
            if(!isRefreshing) {
                isRefreshing = true;
                // try {
                //     const data = await refreshToken();

                // } catch (catch) {
                    
                // }
            }
        }
    }
)





export default apiClient