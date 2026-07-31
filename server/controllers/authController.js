import authModel from "../models/authModels.js"
import { hashPassword, comparePassword } from "../utilities/passwordUtilities.js"
import { generateToken } from "../utilities/generateToken.js"

const cookiOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV==="production",
    sameSite:process.env.NODE_ENV==="production" ? "none" : "lax"
}


export const register = async (req, res) => {
    try {

        const { username, email, password, confirmpassword } = req.body
        if (!username || !email || !password || !confirmpassword) {
            return res.status(400).json({ error: "All fields are  required" })
        }
        if (password !== confirmpassword) {
            return res.status(400).json({ error: "Password does not match" })
        }
        const emailExist = await authModel.findOne({ email })
        if (emailExist) {
            return res.status(400).json({ error: "Email already exist" })
        }
        const hashedPassword = await hashPassword(password)
        const newUser = await authModel.create({
            username, email, password: hashedPassword
        })
        const token = generateToken(newUser._id)

        res.cookie("token", token, cookiOptions)

        res.status(201).json({
            message: "User create successfull",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        })
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ error: "All fileds are required" })
        }
        const existUser = await authModel.findOne({ email })
        if (!existUser) {
            return res.status(400).json({ error: "User not found" })
        }

        const matchedPassword = await comparePassword(password, existUser.password)
        if (!matchedPassword) {
            return res.status(400).json({ error: "Password does not match" })
        }
        const token = generateToken(existUser._id)

        res.cookie("token", token, cookiOptions)
        res.status(200).json({
            message: "Login successfully",
            user: {
                id: existUser._id,
                username: existUser.username,
                email: existUser.email
            }
        })
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }

}


export const getMe = async (req, res) => {
    try {
        const user = await authModel.findById(req.user.id).select("-password")
        if (!user) {
            return res.status(400).json({ error: "User not found" })
        }
        res.status(200).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}


export const logOut = async (req, res) => {
    res.clearCookie("token", cookiOptions)
    res.status(200).json({ message: "Logout successful" })
}