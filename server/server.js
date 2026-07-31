import express from "express"
import connectDB from "./db.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import authRoute from "./routes/authRouter.js"
import expenseRoute from "./routes/expenseRouter.js"
import "dotenv/config"


const PORT = process.env.PORT || 5000
const app = express()

app.use("/uploads", express.static("uploads"));
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(cookieParser())
app.use(express.json())

app.use('/api', authRoute)
app.use('/api', expenseRoute)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running @ port:${PORT}`);
    })
})