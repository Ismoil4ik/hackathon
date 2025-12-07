import React from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import LoginLayout from '../layouts/LoginLayout'
import AdminLayout from '../layouts/AdminLayout'
import UsersLayout from '../layouts/UsersLayout'
import HomePage from '../pages/User/HomePage'
import Profile from '../pages/User/Profile'
import AdminHome from '../pages/Admin/AdminHome'

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/login" replace />,
    },
    {
        path: '/login',
        element: <LoginLayout />,
    },
    {
        element: <ProtectedRoute allowedRole="admin" />,
        children: [
            {
                path: '/admin',
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element:<AdminHome/>
                    }
                ]
            }
        ]
    },
    {
        element: <ProtectedRoute allowedRole="user" />,
        children: [
            {
                path: '/users',
                element: <UsersLayout />,
                children: [
                    {
                        index: true,
                        element: <HomePage />
                    },
                    {
                        path: "profile", 
                        element: <Profile />
                    }
                    
                ]
            }
        ]
    },
    {
        path: '*',
        element: <Navigate to="/login" replace />
    }
])

export default routes