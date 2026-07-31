import mongoose from "mongoose"

const expenseSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true
    },
    merchant: {
        type: String,
        default: "unknown"
    },
    notes: {
        type: String,
    },
    source: {
        type: String,
        enum: ["manual", "scan"],
        default: "manual"
    },
    image: {
        type: String,
        default: null
    },
}, {
    timestampls: true
}
)

export const expenseModel = mongoose.model("expense", expenseSchema)
export default expenseModel;