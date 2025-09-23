import { RouteObject } from "react-router-dom";
import CommonLayout from "../component/layouts/CommonLayout";
import HomePage from "../pages/common/HomePage";

export const commonRoutes : RouteObject[] = [
    {
        element: <CommonLayout/>,
        children: [
            {path: "/", element: <HomePage/>}
        ]
    }
]