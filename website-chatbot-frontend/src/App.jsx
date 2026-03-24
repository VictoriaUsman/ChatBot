import React, { useState, useRef, useEffect } from 'react';
import './App.css';

const MAX_CHARS = 100;

function App() {
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const initialMessage = { 
    role: "assistant", 
    text: "Hi! I'm your ROMTech recovery assistant. How are you feeling today? \n\n*Note: If this is a medical emergency, please dial 911 immediately.*" 
  };

  const [messages, setMessages] = useState([initialMessage]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Placeholder for Behnam's Contract #1 (Frontend -> Backend)
  const handleSend = async () => {
    if (input.length > MAX_CHARS || !input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    // Simulation of Ian's Backend response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        text: "I've received your message. Our team is reviewing the technical integration for this response.",
        actions: [{ type: "link", label: "Visit Support", url: "https://romtech.com/contact" }] 
      }]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="romtech-chat-widget">
      {!isOpen && (
        <button className="chat-launcher" onClick={() => setIsOpen(true)}>
          💬
        </button>
      )}

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>ROMTech Support</span>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="messages-list">
            {messages.map((msg, i) => (
              <div key={i} className={`message-bubble ${msg.role}`}>
                <p style={{ whiteSpace: 'pre-line' }}>{msg.text}</p>
                {msg.actions?.map((action, ai) => (
                  <a key={ai} href={action.url || `tel:${action.value}`} className="action-btn" target="_blank" rel="noreferrer">
                    {action.label}
                  </a>
                ))}
              </div>
            ))}
            {isLoading && <div className="message-bubble assistant typing">Assistant is typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="input-area">
            <div className={`char-counter ${input.length > MAX_CHARS ? 'error' : ''}`}>
              {input.length}/{MAX_CHARS}
            </div>
            <div className="input-row">
              <input 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
              />
              <button onClick={handleSend} disabled={isLoading || input.length > MAX_CHARS}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;