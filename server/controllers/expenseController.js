import expenseModel from "../models/expenseModel.js";
import { parseReceiptWithGemini } from "../utilsServices/geminiParser.js";
import cloudinary from "../config/cloudinary.js";


//Manul-Expense
export const expenseManul = async (req, res) => {
    try {
        const { amount, category, currency, date, merchant, notes } = req.body
        if (!amount || !category || !currency || !date) {
            return res.status(400).json({ error: "All filed required" })
        }
        const expense = await expenseModel.create({
            userId: req.user.id,
            amount: Number(amount),
            category,
            currency,
            date,
            merchant: merchant || "unknown",
            notes,
            source: "manual"
        })
        res.status(201).json({ expense })
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}

//Scan-Expense
export const expenseScan = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "File not uploarded" })
        }
        const extractedText = req.body.text
        if (!extractedText) {
            return res.status(404).json({ error: "No text extracted" })
        }

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: "receipts" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(req.file.buffer);
        });

        console.log("Cloudinary Result:", result);
        console.log("Cloudinary URL:", result.secure_url);

        const parsed = await parseReceiptWithGemini(extractedText)
        console.log("Gemini Parsed:", parsed)

        const expenses = await expenseModel.create({
            userId: req.user.id,
            amount: parsed.amount || 0,
            currency: parsed.currency || "INR",
            category: parsed.category || "Other",
            date: parsed.date || new Date(),
            merchant: parsed.merchant || "Unknown",
            source: "scan",
            // image: `/uploads/${req.file.filename}`
            image: result.secure_url
        });
        res.status(201).json({ message: "Receipt scan sucessfully", expenses })

    } catch (error) {
        console.log("Scan error:", error.message)
        res.status(400).json({ error: error.message || "Scaning failed" })
    }
}


//All-Expense
export const AllExpense = async (req, res) => {
    try {
        const expenses = await expenseModel.find({ userId: req.user.id })
            .sort({ date: -1 })
        res.status(200).json({ message: "All expense", expenses })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}


//Update-Expense
export const expenseUpdate = async (req, res) => {
    try {
        const expenses = await expenseModel.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            req.body,
            { new: true }
        )
        res.status(201).json({ message: "Update successfully...", expenses })
    } catch (error) {
        // res.status(error.status || 500).json({ error: error.message || "internal server error" })
        res.status(500).json({
            error: error.message
        });
    }
}

//Delete-Expense
export const expenseDelete = async (req, res) => {
    try {
        const expense = await expenseModel.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        })
        res.status(200).json({ message: "Delete successfully..." })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}