import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")

    const API = import.meta.env.VITE_API_URL

    const register = async (form) => {
        try {
            const res = await axios.post(`${API}/api/register`, form,
                { withCredentials: true },
            )
            setUser(res.data.user)
            return res.data
        } catch (error) {
            throw error.response?.data || error;

        }
    }

    const login = async (form) => {
        try {
            const res = await axios.post(`${API}/api/login`, form,
                { withCredentials: true }
            )
            setUser(res.data.user)
            return res.data
        } catch (error) {
            toast.error(error.response?.data.error || "Login failed")
            throw error;
        }
    }

    const checkAuth = async () => {
        try {
            const res = await axios.get(`${API}/api/me`,
                { withCredentials: true }
            )
            setUser(res.data.user)
        } catch (error) {
            setUser(null)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        checkAuth();
    }, [])

    const logout = async () => {
        try {
            await axios.post(`${API}/api/logout`,
                { withCredentials: true }
            )
            setUser(null)
        } catch (error) {

        }
    }
    return (
        <AuthContext.Provider value={{ error, user, loading, register, login, checkAuth,logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;
