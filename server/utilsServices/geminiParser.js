import "dotenv/config"
import { GoogleGenAI } from "@google/genai"

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, vertexai: false })

export const parseReceiptWithGemini = async (text) => {
    try {
        const prompt = `You are a receipt parser. Analyze this OCR text from a receipt and extract information.
Respond ONLY with valid JSON, no markdown formatting, no explanation, no extra text.

        {
            "merchant": "store/business name",
                "amount": (number only, the total amount),
            "currency": "3-letter currency code like INR, USD, EUR. If not clearly mentioned in the receipt, default to INR",
                "date": "YYYY-MM-DD format",
                    "category": "must be exactly one of: Food, Travel, Shopping, Fuel, Medical, Stay, Online, Other"
        }

Receipt OCR Text:
${text}
`
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        })
        const responseText = response.candidates[0].content.parts[0].text
        const cleanJson = responseText.replace(/```json|```/g, "").trim()
        return JSON.parse(cleanJson)

    } catch (error) {
        console.log("Gemini parsing error:", error.message)
        return {
            merchant: "Unknown",
            amount: 0,
            currency: "INR",
            date: new Date().toISOString(),
            category: "Other"
        }
    }
}