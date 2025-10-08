// src/pages/DoctorMessages.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ChatBox from "../components/Chatbox"
import { useDoctorAuth } from '../Contexts/Doctor';

const DoctorMessages = () => {
    const [conversations, setConversations] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const { doctor } = useDoctorAuth();
    const token = doctor?.token;

    useEffect(() => {
        if (!token) return;
        const fetchConversations = async () => {
            try {
                const res = await axios.get('http://localhost:3000/doctors/conversations', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const validConversations = res.data.filter(patient => patient !== null);
                setConversations(validConversations);
            } catch (error) {
                console.error("Failed to fetch conversations", error);
            }
        };
        fetchConversations();
    }, [token]);

    const handleSelectPatient = (patient) => {
        setSelectedPatient(patient);
    };

    return (
        <div style={styles.container}>
            <div style={styles.sidebar}>
                <h2>Conversations</h2>
                {conversations.length > 0 ? (
                    conversations.map(patient => (
                        <div 
                            key={patient._id} 
                            style={styles.conversationItem}
                            onClick={() => handleSelectPatient(patient)}
                        >
                            {patient.name}
                        </div>
                    ))
                ) : <p>No conversations yet.</p>}
            </div>
            <div style={styles.chatArea}>
                {selectedPatient ? (
                    <ChatBox
                        key={selectedPatient._id} // Important: re-mounts ChatBox when patient changes
                        receiverId={selectedPatient._id}
                        receiverName={selectedPatient.name}
                    />
                ) : (
                    <div style={styles.placeholder}>Select a conversation to start chatting.</div>
                )}
            </div>
        </div>
    );
};

// Basic styles to create the layout
const styles = {
    container: { display: 'flex', height: 'calc(100vh - 80px)' /* Adjust for your navbar height */ },
    sidebar: { width: '30%', borderRight: '1px solid #ccc', padding: '1rem' },
    chatArea: { width: '70%', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    conversationItem: { padding: '1rem', cursor: 'pointer', borderBottom: '1px solid #eee' },
    placeholder: { textAlign: 'center', color: '#888' }
};

export default DoctorMessages;