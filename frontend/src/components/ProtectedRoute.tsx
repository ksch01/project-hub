import { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router'

import { useAuth } from "../context/AuthContext.tsx"

export default function ProtectedRoute() {
    const {
        isAuthenticated,
        isLoading,
        checkAuth
    } = useAuth()

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}