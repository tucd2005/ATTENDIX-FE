import { RouteObject } from "react-router-dom";
import AuthLayout from "../component/layouts/AuthLayout";
import LoginPage from "../pages/auth/login/LoginPage";
import RegisterPage from "../pages/auth/register/RegisterPage";
import ForgotPasswordPage from "../pages/auth/forgot-password/ForgotPasswordPage";

const authRoutes: RouteObject[] = [
    {
        element: <AuthLayout/>,
        children: [
            {path: "/login", element: <LoginPage/>},
            {path: "/register", element: <RegisterPage/>},
			{ path: "/forgot-password", element: <ForgotPasswordPage /> },

        ]
    }
]

export default authRoutes