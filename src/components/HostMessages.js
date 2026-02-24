import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import '../styles/HostMessages.css';

const HostMessages = () => {
  const { user } = useContext(UserContext);
  const [messages, setMessages] = React.useState([
    {
      id: 1,
      from: 'John Doe',
      subject: 'Inquiry about your property',
      message: 'Hello, I am interested in booking your homestay...',
      date: new Date(Date.now() - 86400000),
      read: false,
    },
    {
      id: 2,
      from: 'Jane Smith',
      subject: 'Booking confirmation',
      message: 'Thank you for confirming my booking...',
      date: new Date(Date.now() - 172800000),
      read: true,
    },
  ]);

  const unreadMessages = messages.filter(m => !m.read).length;

  return (
    <div className="host-messages">
      <h1>Messages</h1>
      <p className="subtitle">Unread: {unreadMessages}</p>

      <div className="messages-container">
        <div className="messages-list">
          {messages.length > 0 ? (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-item ${msg.read ? 'read' : 'unread'}`}
              >
                <div className="message-header">
                  <h4>{msg.from}</h4>
                  <span className="date">
                    {msg.date.toLocaleDateString()}
                  </span>
                </div>
                <p className="subject">{msg.subject}</p>
                <p className="preview">{msg.message}</p>
                <button className="btn-action">Reply</button>
              </div>
            ))
          ) : (
            <p className="empty-message">No messages yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HostMessages;
