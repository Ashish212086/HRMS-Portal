// src/pages/Messages/Messages.jsx
import React from "react";

const Messages = () => {
  const dummyMessages = [
    { id: 1, sender: "HR", subject: "Welcome!", content: "Welcome to DevNexus!" },
    { id: 2, sender: "Admin", subject: "Policy Update", content: "New policy has been shared." },
  ];

  return (
    <div className="p-6 bg-white rounded-xl shadow-md h-[80vh] overflow-auto">
      <h2 className="text-xl font-semibold mb-4">Inbox</h2>
      {dummyMessages.map((msg) => (
        <div key={msg.id} className="mb-4 border-b pb-3">
          <h4 className="text-lg font-bold">{msg.subject}</h4>
          <p className="text-sm text-gray-500">From: {msg.sender}</p>
          <p className="mt-1">{msg.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Messages;
