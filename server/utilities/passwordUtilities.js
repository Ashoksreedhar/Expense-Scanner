import bcrypt from "bcryptjs"

export const hashPassword = async (password) => {
    const hashedPassword = await bcrypt.hash(password, 5)
    return hashedPassword;
}

export const comparePassword = async (password, hashedPassword) => {
    const matchedPassword = await bcrypt.compare(password, hashedPassword)
    return matchedPassword;
}

