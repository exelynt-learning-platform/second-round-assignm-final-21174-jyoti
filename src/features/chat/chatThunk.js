import { createAsyncThunk } from "@reduxjs/toolkit";
import { sendMessageToGemini } from "../../services/geminiApi";

export const sendChatMessage = createAsyncThunk(
  "chat/sendChatMessage",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { messages } = getState().chat;

      const formattedMessages = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const lastUserMessage =
        formattedMessages[formattedMessages.length - 1]?.content;

      const aiReply = await sendMessageToGemini(lastUserMessage);

      return aiReply;
    } catch (error) {
      console.error("Thunk Error:", error);
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
);