import { LoginPayload, RegisterPayload, UserResponse } from "../common/types/auth-user.types"
import apiClient from "./apiClient"


export const registerUser = async (payload: RegisterPayload): Promise<UserResponse> => {
    const response = await apiClient.post<UserResponse>("/auth/register",payload);
    return response.data
}

export const loginUser = async(payload: LoginPayload):Promise<any> => {
    const response = await apiClient.post<UserResponse>("/auth/register", payload);
    return response.data
};

export const forgotPassword = async (payload:{email: string}) => {
    const response = await apiClient.post("/auth/forgot-password", payload);
    return response.data;
}

export const refreshToken = async() : Promise<{accessToken: string}> => {
    const response = await apiClient.post("/auth/refesh-token");
    return response.data.data
}