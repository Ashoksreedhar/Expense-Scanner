import jwt from "jsonwebtoken"


const maxAge = 3 * 24 * 60 * 60

export const generateToken = (id, role = "user") => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined");
    }


    return jwt.sign({ id, role },
         process.env.JWT_SECRET,
        { expiresIn: maxAge }
    )
}