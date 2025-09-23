import React from 'react'
import { RouteObject } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import { RoleEnum } from '../common/types'
import AdminLayout from '../component/layouts/AdminLayout'
import UserManagementPage from '../pages/admin/manager-user/UserManagementPage'
import MajorManagermentPage from '../pages/admin/manager-major/MajorManagementPage'

const adminRoutes: RouteObject[] = [
    {
        path: "/super-admin",
        element: (
            <ProtectedRoute allowedRoles={[RoleEnum.SUPER_ADMIN]}>
                <AdminLayout/>
            </ProtectedRoute>
        ),
        children: [
            {
                path: "users",
                element: <UserManagementPage/>
            },
            {
                path: "majors",
                element: <MajorManagermentPage/>
            }
        ]

    }
]

export default adminRoutes
