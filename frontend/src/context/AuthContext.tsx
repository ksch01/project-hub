import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react'

import { getDeviceId } from "../util/device.ts"

import type { Auth, User, AuthInfo } from "../util/api.ts"
import {
    setAuthRefreshHandler,
    refreshAuth,
    loginUser,
    logoutUser,
    signupUser,
} from "../util/api.ts"

type AuthContextType = {
    auth: Auth | null,
    user: User | null,
    isAuthenticated: boolean
    isLoading: boolean
    checkAuth: () => Promise<void>
    login: (email: string, password: string) => Promise<void>
    signup: (email: string, name: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [auth, setAuth] = useState<Auth | null>(null)
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    const authHandler = (authInfo: AuthInfo) => {
        setAuth(authInfo.auth)
        setUser(authInfo.user)
    }

    const checkAuth = async () => {
        setIsLoading(true)

        try {
            if (!!auth) {
                const existingToken = auth.accessToken

                const payload = JSON.parse(
                    atob(existingToken.split('.')[1])
                )

                const isValid = payload.exp * 1000 > Date.now()

                if (isValid) {
                    return
                }
            }

            await refreshAuth()
        } catch {
            setAuth(null)
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        setAuthRefreshHandler(authHandler)
        checkAuth()
    }, [])

    const login = async (email: string, password: string) => {
        const response = await loginUser(email, password)

        if (!response.ok) {
            throw new Error('Login failed')
        }
    }

    const signup = async (email: string, name: string, password: string) => {
        const response = await signupUser(email, name, password)

        if (!response.ok) {
            throw new Error('Sign up failed')
        }
    }

    const logout = async () => {
        const response = await logoutUser()

        if (!response.ok) {
            throw new Error("Logout failed")
        }
    }

    return (
        <AuthContext.Provider
            value={{
                auth,
                user,
                isAuthenticated: !!auth,
                isLoading,
                checkAuth,
                login,
                signup,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }

    return context
}