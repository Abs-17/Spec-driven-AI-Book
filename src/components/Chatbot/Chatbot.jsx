import React, { useState } from "react";
import styles from "./chatbot.module.css";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const askBot = async () => {
    if (!question.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: question },
      { sender: "bot", text: "", typing: true },
    ]);

    setQuestion("");

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      typeBotMessage(data.answer);
    } catch {
      replaceTyping("Server error. Try again.");
    }
  };

  const replaceTyping = (text) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.typing ? { sender: "bot", text } : m
      )
    );
  };

  const typeBotMessage = (fullText) => {
    let i = 0;
    const interval = setInterval(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.typing
            ? { ...m, text: fullText.slice(0, i + 1) }
            : m
        )
      );
      i++;
      if (i >= fullText.length) {
        clearInterval(interval);
        setMessages((prev) =>
          prev.map((m) => (m.typing ? { ...m, typing: false } : m))
        );
      }
    }, 20);
  };

  return (
    <>
      <div className={styles.floating} onClick={() => setOpen(!open)}>
        🤖
      </div>

      {open && (
        <div className={styles.chatbox}>
          <h4>Ask the Book</h4>

          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`${m.sender === "user" ? styles.user : styles.bot} ${
                  m.typing ? styles.typing : ""
                }`}
              >
                {m.text || "typing"}
              </div>
            ))}
          </div>

          <div className={styles.inputBox}>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askBot()}
              placeholder="Ask something..."
            />
            <button onClick={askBot}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}
