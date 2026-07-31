import { createContext, useContext, useEffect, useState } from "react"
import axios from "axios";
import toast from "react-hot-toast";


const ExpensesContext = createContext()
const API = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API,
    withCredentials: true
})

export const ExpensesProvider = ({ children }) => {

    const [expenses, setExpenses] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")


    const addExpenses = async (form) => {
        try {
            const res = await api.post('/api/expense', form)
            console.log("Response:", res.data)
            await getExpenses()
        } catch (error) {
            throw error.response?.data || error
        }
    }

    const scanReceipt = async (formData) => {
        try {
            const res = await api.post(`/api/scan`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
            await getExpenses()
            return res.data
        } catch (error) {
            throw error.response?.data || error
        }
    }

    const getExpenses = async () => {
        try {
            setLoading(true);
            const res = await api.get(`/api/getAll`);
            setExpenses(res.data.expenses);
        } catch (error) {
            setError(error.response?.data.error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getExpenses()
    }, [])


    //Expenses-updates
    const updateExpenses = async (id, data) => {
        try {
            const res = await api.put(`/api/update/${id}`, data)
            setExpenses(prev =>
                prev.map(item =>
                    item._id === id ? res.data.expenses : item
                )
            )
            return res.data
        } catch (error) {
            throw error.response?.data || error
        }
    }

    //Delete expenses
    const deleteExpenses = async (id) => {
        try {
            const res = await api.delete(`/api/delete/${id}`);
            setExpenses(prev =>
                prev.filter(item => item._id !== id)
            )
            toast.success(res.data.message)
        } catch (error) {
            setError(error)
        }
    }

    return (
        <ExpensesContext.Provider value={{ expenses, loading, error, getExpenses, addExpenses, scanReceipt, updateExpenses, deleteExpenses }}>
            {children}
        </ExpensesContext.Provider>
    )
}

export const useExpenses = () => useContext(ExpensesContext)


