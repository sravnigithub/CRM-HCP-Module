
import React, { useState, useRef, useEffect } from "react";
import "./ChatBox.css";

function ChatBox({ onLog, messages = [] }) {
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const send = () => {
        if (!input.trim()) return;
        onLog(input);
        setInput("");
    };

    return (
        <div className="chat-container card">
            <div className="chat-header-section">
                <div className="chat-icon">🤖</div>
                <div className="chat-title-group">
                    <div className="chat-title">AI Assistant</div>
                    <div className="chat-subtitle">Log interaction via chat</div>
                </div>
            </div>
            
            <div className="chat-messages-area">
                {messages.length === 0 ? (
                    <div className="chat-placeholder">
                        Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure") or ask for help.
                    </div>
                ) : (
                    messages.map((m, i) => (
                        <div key={i} className={`chat-bubble-wrapper ${m.sender}`}>
                            <div className="chat-bubble">
                                {m.text}
                            </div>
                        </div>
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-wrapper">
                <input
                    className="chat-input-field"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && send()}
                    placeholder="Describe interaction..."
                />
                <button className="chat-log-btn" onClick={send}>
                    <span>⚠️</span> Log
                </button>
            </div>
        </div>
    );
}

export default ChatBox;