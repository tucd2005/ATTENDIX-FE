import * as authUser from "../common/types/auth-user.types"
import apiClient from "./apiClient"


export const registerUser = async(payload: authUser.RegisterPayload): Promise<authUser.UserResponse> => {
    const response = await apiClient.post<authUser, RegisterPayLoad>
}