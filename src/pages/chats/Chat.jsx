// src/pages/Chat/Chat.jsx
import React, { useState } from "react";
import { useChat } from "../../context/ChatContext";

const Chat = () => {
  const { selectedUser, messages, sendMessage } = useChat();
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (selectedUser && input.trim() !== "") {
      sendMessage(selectedUser.id, input);
      setInput("");
    }
  };

  return (
    <div className="h-full flex flex-col bg-white shadow rounded-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-violet-600 text-white px-4 py-3 font-semibold text-lg">
        {selectedUser ? selectedUser.name : "Select a user to start chatting"}
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {(messages[selectedUser?.id] || []).map((msg, index) => {
          const isMe = msg.sender === "me";
          return (
            <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-xs px-4 py-2 rounded-lg text-sm ${ isMe ? "bg-violet-500 text-white rounded-br-none" : "bg-gray-200 text-gray-800 rounded-bl-none" }`}>
                <div>{msg.text}</div>
                <div className="text-[10px] text-right mt-1 opacity-70">{msg.timestamp}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Input */}
      <div className="border-t px-4 py-3 bg-white flex items-center gap-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message..." className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
        <button onClick={handleSend} className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-full text-sm">Send</button>
      </div>
    </div>
  );
};

export default Chat;
