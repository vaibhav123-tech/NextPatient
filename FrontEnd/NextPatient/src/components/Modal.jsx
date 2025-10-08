import React from 'react';

const Modal = ({ onClose, children }) => {
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={handleContentClick}>
        {children}
      </div>
    </div>
  );
};

const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000, // Ensures the modal is on top of everything else
    backdropFilter: 'blur(5px)', // Adds a nice blur effect to the background
  },
  modalContent: {
    position: 'relative',
  }
};

export default Modal;

