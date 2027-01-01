import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react'

type Auth = {
    accessToken: string
    user: {
        id: number
        name: string
        email: string
    }
}

type AuthContextType = {
    auth: Auth | null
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
    const [isLoading, setIsLoading] = useState(true)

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

            const response = await fetch('/api/auth/refresh', {
                method: 'POST',
                headers: {
                    'X-Device-Id': 'debug-test'
                },
                credentials: 'include',
            })

            if (!response.ok) {
                setAuth(null)
                return
            }

            const json = await response.json()
            setAuth(json)
        } catch {
            setAuth(null)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        checkAuth()
    }, [])

    const login = async (email: string, password: string) => {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Device-Id': 'debug-test'
            },
            credentials: 'include',
            body: JSON.stringify({ email, password }),
        })

        if (!response.ok) {
            throw new Error('Login failed')
        }

        const auth = await response.json()
        setAuth(auth)
    }

    const signup = async (email: string, name: string, password: string) => {
        const response = await fetch('/api/auth/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Device-Id': 'debug-test'
            },
            credentials: 'include',
            body: JSON.stringify({ email, name, password }),
        })

        if (!response.ok) {
            throw new Error('Sign up failed')
        }

        const auth = await response.json()
        setAuth(auth)
    }

    const logout = async () => {
        const response = await fetch('/api/auth/logout', {
            method: 'POST',
            headers: {
                "Authorization": `Bearer ${auth?.accessToken}`
            },
            credentials: 'include'
        })

        if (!response.ok) {
            throw new Error("Logout failed")
        }

        setAuth(null)
    }

    return (
        <AuthContext.Provider
            value={{
                auth,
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