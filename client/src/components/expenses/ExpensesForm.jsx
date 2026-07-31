import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { CurrencyFields } from './fields/CurrencyFields'
import { AmountField } from './fields/AmountField'
import { DatePicker } from './fields/DatePicker'
import { CategorySelector } from './fields/CategorySelector'
import { NotesField } from './fields/NotesField'
import { AttachReceipts } from './fields/AttachReceipts'
import { ExpenseFormActions } from './ExpenseFormActions'
import MerchantName from './fields/MerchantName'
import { useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useExpenses } from '../../context/ExpensesContext'

export const ExpensesForm = () => {

    const { addExpenses, updateExpenses } = useExpenses()
    const location = useLocation()
    const editData = location.state?.editData
    const [form, setForm] = useState({
        currency: "USD",
        amount: "",
        date: "",
        category: "",
        merchant: "",
        notes: "",
    });

    useEffect(() => {
        if (editData) {
            setForm({
                currency: editData.currency || "USD",
                amount: editData.amount || "",
                date: editData.date?.split("T")[0] || "",
                category: editData.category || "",
                merchant: editData.merchant || "",
                notes: editData.notes || "",
            });
        }
    }, [editData]);

    const update = (key, value) =>
        setForm({ ...form, [key]: value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.amount) {
            alert("Amount is required");
            return;
        }

        if (!form.category.trim()) {
            alert("Category is required");
            return;
        }

        if (!form.date) {
            alert("Date is required");
            return;
        }
        if (editData) {
            await updateExpenses(editData._id, form);
            toast.success("Update successfully")
        } else {
            await addExpenses({
                ...form,
                source: "manual",
            });
        }

        setForm({
            currency: "USD",
            amount: "",
            date: "",
            category: "",
            merchant: "",
            notes: "",
        });
    };


    return (
        <form onSubmit={handleSubmit} className='p-8 space-y-8'>

            <div className='grid md:grid-cols-3 gap-6'>
                <CurrencyFields
                    value={form.currency}
                    onChange={(v) => update("currency", v)}
                />

                <AmountField
                    value={form.amount}
                    onChange={(v) => update("amount", v)}
                />
            </div>

            <div className='grid md:grid-cols-2 gap-6'>
                <DatePicker
                    value={form.date}
                    onChange={(v) => update("date", v)}

                />
                <CategorySelector
                    value={form.category}
                    onChange={(v) => update("category", v)}

                />
            </div>

            <MerchantName
                value={form.merchant}
                onChange={(v) => update("merchant", v)}
            />



            <NotesField
                value={form.notes}
                onChange={(v) => update("notes", v)}

            />
            <div className='flex items-center justify-between pt-6 border-t border-border-subtle'>
                <AttachReceipts />
                <ExpenseFormActions />
            </div>


        </form>
    )
}
