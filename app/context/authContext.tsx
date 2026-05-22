import { BASE_URL } from '@/lib/all-constants';
import { createContext, useContext, useEffect, useState } from 'react'

interface AuthState {
    accessToken: string | null
    user: { id: number; role: string } | null
}

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>
    register: (name: string, email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [auth, setAuth] = useState<AuthState>({ accessToken: null, user: null })
    const [isLoading, setIsLoading] = useState(true) 

    useEffect(() => {
        const restoreSession = async () => {
            try {
                const res = await fetch(`/api/v1/auth/me`, { credentials: 'include' })
                if (res.ok) {
                    const data = await res.json()
                    setAuth({ accessToken: data.data.accessToken, user: data.data.user })
                }
                
            } finally {
                setIsLoading(false)
            }
        }
        restoreSession()
    }, [])

    const register = async (name: string, email: string, password: string) => {
        console.log(name, email, password);
        
        const res = await fetch(`/api/v1/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',   
            body: JSON.stringify({ name, email, password })
        })
        const data = await res.json()
        console.log(data);

        if (!data.success) throw new Error(data.message)
        setAuth({ accessToken: data.data.accessToken, user: data.data.user })
    }

    const login = async (email: string, password: string) => {
        const res = await fetch(`/api/v1/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password })
        })
        const data = await res.json()
        
        if (!data.success) throw new Error(data.message)
        setAuth({ accessToken: data.data.accessToken, user: data.data.user })
    }

    const logout = async () => {
        await fetch('/api/v1/auth/logout', { method: 'POST', credentials: 'include' })
        setAuth({ accessToken: null, user: null })
    }

    return (
        <AuthContext.Provider value={{ ...auth, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
    return ctx
}