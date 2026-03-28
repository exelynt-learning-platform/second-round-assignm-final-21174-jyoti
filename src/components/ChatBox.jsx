import React from "react";
import { useDispatch, useSelector } from "react-redux";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import Loader from "./Loader";
import { addUserMessage } from "../features/chat/chatSlice";
import { sendChatMessage } from "../features/chat/chatThunk";

export default function ChatBox() {
  const dispatch = useDispatch();
  const { messages, loading, error } = useSelector((state) => state.chat);

  const handleSend = (text) => {
    dispatch(addUserMessage(text));
    dispatch(sendChatMessage());
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">AI Chatbox</h2>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <ChatMessage key={index} role={msg.role} content={msg.content} />
        ))}

        {loading && <Loader />}
        {error && <p className="error">{error}</p>}
      </div>

      <ChatInput onSend={handleSend} loading={loading} />
    </div>
  );
}