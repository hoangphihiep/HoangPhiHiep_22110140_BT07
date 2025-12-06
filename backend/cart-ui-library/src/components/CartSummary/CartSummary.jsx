import React from 'react';
import Card from '../Card/Card';
import Button from '../Button/Button';
import './CartSummary.css';

/**
 * CartSummary Component
 * @param {number} totalAmount - Total amount
 * @param {number} selectedTotal - Selected items total
 * @param {number} itemCount - Total items count
 * @param {number} selectedCount - Selected items count
 * @param {function} onCheckout - Checkout handler
 */
const CartSummary = ({ 
  totalAmount = 0,
  selectedTotal = 0,
  itemCount = 0,
  selectedCount = 0,
  onCheckout,
  ...props 
}) => {
  return (
    <Card className="cart-summary" title="Order Summary" {...props}>
      <div className="cart-summary-content">
        <div className="cart-summary-row">
          <span className="cart-summary-label">Total Items:</span>
          <span className="cart-summary-value">{itemCount}</span>
        </div>
        
        <div className="cart-summary-row">
          <span className="cart-summary-label">Selected Items:</span>
          <span className="cart-summary-value">{selectedCount}</span>
        </div>

        <div className="cart-summary-divider"></div>

        <div className="cart-summary-row">
          <span className="cart-summary-label">Subtotal:</span>
          <span className="cart-summary-value">${totalAmount.toFixed(2)}</span>
        </div>

        <div className="cart-summary-row">
          <span className="cart-summary-label">Shipping:</span>
          <span className="cart-summary-value">Free</span>
        </div>

        <div className="cart-summary-divider"></div>

        <div className="cart-summary-row cart-summary-total">
          <span className="cart-summary-label">Selected Total:</span>
          <span className="cart-summary-value">${selectedTotal.toFixed(2)}</span>
        </div>

        <Button 
          variant="primary" 
          size="large"
          disabled={selectedCount === 0}
          onClick={onCheckout}
          style={{ width: '100%', marginTop: '16px' }}
        >
          Proceed to Checkout ({selectedCount})
        </Button>
      </div>
    </Card>
  );
};

export default CartSummary;
