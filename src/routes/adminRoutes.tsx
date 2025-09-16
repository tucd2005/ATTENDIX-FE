import React from 'react'
import { RouteObject } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import { RoleEnum } from '../common/types'
import AdminLayout from '../component/layouts/AdminLayout'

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
                element: <UserManager/>
            }
        ]

    }
]

export default adminRoutes
