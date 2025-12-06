import React from 'react';
import './Modal.css';

/**
 * Modal Component
 * @param {boolean} visible - Modal visibility
 * @param {function} onClose - Close handler
 * @param {string} title - Modal title
 * @param {React.ReactNode} children - Modal content
 * @param {React.ReactNode} footer - Modal footer
 */
const Modal = ({ 
  visible = false,
  onClose,
  title,
  children,
  footer,
  width = '520px',
  className = '',
  ...props 
}) => {
  if (!visible) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div className="cart-modal-overlay" onClick={handleOverlayClick}>
      <div className={`cart-modal ${className}`} style={{ width }} {...props}>
        <div className="cart-modal-header">
          <h3 className="cart-modal-title">{title}</h3>
          <button className="cart-modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="cart-modal-body">
          {children}
        </div>
        {footer && (
          <div className="cart-modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
