import React from 'react';
import './Card.css';

/**
 * Card Component
 * @param {React.ReactNode} children - Card content
 * @param {string} title - Card title
 * @param {boolean} hoverable - Enable hover effect
 */
const Card = ({ 
  children, 
  title,
  hoverable = false,
  className = '',
  ...props 
}) => {
  const classes = `cart-card ${hoverable ? 'cart-card--hoverable' : ''} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {title && <div className="cart-card-title">{title}</div>}
      <div className="cart-card-body">
        {children}
      </div>
    </div>
  );
};

export default Card;
