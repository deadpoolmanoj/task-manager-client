import { useAuth } from "../context/authContext";

export const apiCall = async (url: string, options: RequestInit = {}, accessToken: string | null) => {
    return fetch(url, {
        ...options,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
            ...options.headers,
        }
    })
}

const { accessToken } = useAuth()
const res = await apiCall('/api/v1/tasks', {}, accessToken)