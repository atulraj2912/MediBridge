import React, { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
  language: string;
};

import axios from "axios";
import { LANGUAGES } from "@/lib/i18n";

const API_KEY = "PI3FUF4K3EYQW2JPQUMS7HWQUW6LPBLL2XZ3JOT2VQQTMKYT";

export default function MultilingualChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setMessages([...messages, { role: "user", content: input, language }]);
    try {
      // Replace with your actual chatbot API endpoint
      const response = await axios.post("/api/chatbot", {
        message: input,
        language,
        apiKey: API_KEY,
      });
      setMessages([...messages, { role: "user", content: input, language }, { role: "assistant", content: response.data.reply, language }]);
      setInput("");
    } catch (err) {
      setMessages([...messages, { role: "user", content: input, language }, { role: "assistant", content: "Sorry, something went wrong.", language }]);
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 border rounded shadow bg-white">
      <h2 className="text-lg font-bold mb-2">Virtual Health Assistant</h2>
      <div className="mb-2">
        <label htmlFor="language" className="mr-2">Language:</label>
        <select id="language" value={language} onChange={e => setLanguage(e.target.value)}>
          {LANGUAGES.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.label}</option>
          ))}
        </select>
      </div>
      <div className="h-64 overflow-y-auto border p-2 mb-2 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-1 ${msg.role === "user" ? "text-right" : "text-left"}`}>
            <span className={`inline-block px-2 py-1 rounded ${msg.role === "user" ? "bg-blue-100" : "bg-green-100"}`}>{msg.content}</span>
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          type="text"
          className="flex-1 border rounded px-2 py-1 mr-2"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your health question..."
          disabled={loading}
        />
        <button
          className="bg-blue-500 text-white px-4 py-1 rounded"
          onClick={sendMessage}
          disabled={loading}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}
