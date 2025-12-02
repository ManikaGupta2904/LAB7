import { useState, useEffect } from 'react';
import '../styles/Messages.css';

export default function Messages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
  fetch('http://localhost:3001/messages')
      .then(res => res.json())
      .then(setMessages)
      .catch(() => setMessages([]));
  }, []);

  return (
    <div className="messages-page">
      <h1>Messages</h1>
      {messages.length === 0 ? <p>No messages yet.</p> : (
        <div className="messages-list">
          {messages.map((msg, i) => (
            <div key={i} className="message-card">
              <h3>{msg.name}</h3>
              <p><strong>Subject:</strong> {msg.subject}</p>
              <p>{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
