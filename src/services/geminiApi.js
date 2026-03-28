import axios from "axios";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

export const sendMessageToGemini = async (message) => {
  try {
    console.log("API KEY:", API_KEY);
    console.log("Sending message:", message);

    const response = await axios.post(API_URL, {
      contents: [
        {
          parts: [{ text: message }],
        },
      ],
    });

    console.log("Gemini Full Response:", response.data);

    return (
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response from AI"
    );
  } catch (error) {
    console.error("Gemini API Error Full:", error);
    console.error("Gemini API Error Response:", error.response?.data);

    throw new Error(
      error.response?.data?.error?.message || "Failed to fetch AI response"
    );
  }
};