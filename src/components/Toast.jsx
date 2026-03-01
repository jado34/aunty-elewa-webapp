import React, { useEffect, useState } from 'react';

const Toast = ({ toast, onClose }) => {
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsClosing(true);
            setTimeout(onClose, 300); // Wait for transition
        }, toast.duration);

        return () => clearTimeout(timer);
    }, [toast.duration, onClose]);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(onClose, 300);
    };

    return (
        <div className={`toast toast-${toast.type} ${isClosing ? 'toast-fade-out' : 'toast-fade-in'}`}>
            <span className="toast-message">{toast.message}</span>
            <button className="toast-close" onClick={handleClose}>&times;</button>
        </div>
    );
};

export default Toast;
