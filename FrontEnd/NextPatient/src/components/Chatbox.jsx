import React, { useState, useEffect, useRef } from 'react';
import { socket } from '../socket';
import { useAuth } from '../Contexts/Patient';
import { useDoctorAuth } from '../Contexts/Doctor';
import axios from 'axios';

const ChatBox = ({ receiverId, receiverName, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const { user: patientUser } = useAuth();
  const { doctor: doctorUser } = useDoctorAuth();
  
  const messagesEndRef = useRef(null);

  const sender = patientUser ? patientUser.User : (doctorUser ? doctorUser.doctor : null);
  const senderId = sender?.id;
  const token = patientUser ? patientUser.token : (doctorUser ? doctorUser.token : null);

  useEffect(() => {
    if (!receiverId || !token) return;

    const chatHistoryUrl = patientUser 
      ? `http://localhost:3000/patients/chat/${receiverId}`
      : `http://localhost:3000/doctors/chat/${receiverId}`;

    const fetchHistory = async () => {
      setLoading(true);
      try {
        const res = await axios.get(chatHistoryUrl, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessages(res.data || []);
      } catch (error) {
        console.error("Failed to fetch chat history:", error);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [receiverId, token, patientUser]);

  useEffect(() => {
    const handleReceiveMessage = (data) => {
      if (data.senderId === receiverId) {
        setMessages(prevMessages => [...prevMessages, data]);
      }
    };
    socket.on('receiveMessage', handleReceiveMessage);
    return () => {
      socket.off('receiveMessage', handleReceiveMessage);
    };
  }, [receiverId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !senderId || !receiverId) {
      return;
    }
    const messageData = {
      receiverId: receiverId,
      message: newMessage,
    };
    socket.emit('send-messages', messageData);
    const optimisticMessage = {
        senderId: senderId,
        message: newMessage,
    }
    setMessages(prevMessages => [...prevMessages, optimisticMessage]);
    setNewMessage('');
  };

  // Combine base input styles with dynamic focus styles
  const inputStyle = {
    ...styles.input,
    ...(isInputFocused && styles.inputFocused)
  };

  // Combine base button styles with dynamic hover styles
  const buttonStyle = {
    ...styles.button,
    ...(isButtonHovered && styles.buttonHover)
  };

  return (
    <div style={styles.chatBox}>
      <div style={styles.chatHeader}>
        <h3 style={styles.headerTitle}>Chat with {receiverName || '...'}</h3>
        {onClose && <button onClick={onClose} style={styles.closeBtn}>×</button>}
      </div>

      <div style={styles.messageList}>
        {loading && <p style={styles.chatInfo}>Loading conversation...</p>}
        {!loading && messages.length === 0 && <p style={styles.chatInfo}>No messages yet. Say hello!</p>}
        
        {messages.map((msg, index) => (
          <div 
            key={index} 
            style={{
              ...styles.messageBubble, 
              ...(msg.senderId === senderId ? styles.sent : styles.received)
            }}
          >
            <p style={styles.messageText}>{msg.message}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form style={styles.messageForm} onSubmit={handleSendMessage}>
        <input
          type="text"
          style={inputStyle}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          required
        />
        <button 
          type="submit"
          style={buttonStyle}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
        >
          Send
        </button>
      </form>
    </div>
  );
};

// --- STYLES OBJECT ---
// All styles are now self-contained within this object
const styles = {
  chatBox: {
    display: 'flex',
    flexDirection: 'column',
    width: '400px',
    height: '600px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
    overflow: 'hidden',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  chatHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    backgroundColor: '#0d9eff',
    color: 'white',
    flexShrink: 0,
  },
  headerTitle: {
    margin: 0,
    fontSize: '1.2rem',
    fontWeight: 700,
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '1.8rem',
    cursor: 'pointer',
    lineHeight: 1,
    padding: 0,
  },
  messageList: {
    flexGrow: 1,
    padding: '1.5rem',
    overflowY: 'auto',
    backgroundColor: '#f7f8fa',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  chatInfo: {
    textAlign: 'center',
    color: '#888',
    fontSize: '0.9rem',
  },
  messageBubble: {
    padding: '0.8rem 1.2rem',
    borderRadius: '20px',
    maxWidth: '80%',
    wordWrap: 'break-word',
    lineHeight: 1.4,
  },
  messageText: {
    margin: 0,
  },
  sent: {
    backgroundColor: '#0d9eff',
    color: 'white',
    alignSelf: 'flex-end',
    borderBottomRightRadius: '5px',
  },
  received: {
    backgroundColor: '#e9eaf2',
    color: '#333',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: '5px',
  },
  messageForm: {
    display: 'flex',
    padding: '1rem',
    borderTop: '1px solid #e0e0e0',
    backgroundColor: '#fff',
    flexShrink: 0,
  },
  input: {
    flexGrow: 1,
    border: '1.5px solid #ddd',
    borderRadius: '25px',
    padding: '0.8rem 1.2rem',
    marginRight: '0.8rem',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  inputFocused: {
    borderColor: '#0d9eff',
  },
  button: {
    border: 'none',
    backgroundColor: '#0d9eff',
    color: '#fff',
    fontWeight: 600,
    padding: '0.8rem 1.5rem',
    borderRadius: '25px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  buttonHover: {
    backgroundColor: '#007acc',
  },
};

export default ChatBox;