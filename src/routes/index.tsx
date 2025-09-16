import { createBrowserRouter, RouteObject, RouterProvider } from "react-router-dom";
import authRoutes from "./authRoutes";
import NotFoundPage from "../pages/common/NotFoundPage";

const routes: RouteObject[] = [{
},
...authRoutes,
    { path: "**", element: <NotFoundPage/>}
]

const Routes = createBrowserRouter(routes); 
export const AppRoutes = () => {
    return (
        <>
            <RouterProvider router={Routes}/>
        </>
    )
}