import React from 'react';
import Card from '../Card/Card';
import Button from '../Button/Button';
import './CartItem.css';

/**
 * CartItem Component
 * @param {object} item - Cart item data
 * @param {function} onQuantityChange - Quantity change handler
 * @param {function} onRemove - Remove handler
 * @param {function} onSelectChange - Selection change handler
 */
const CartItem = ({ 
  item,
  onQuantityChange,
  onRemove,
  onSelectChange,
  ...props 
}) => {
  const { id, product, quantity, price, selected } = item;

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity > 0) {
      onQuantityChange?.(id, newQuantity);
    }
  };

  const subtotal = (price * quantity).toFixed(2);

  return (
    <Card className="cart-item" hoverable {...props}>
      <div className="cart-item-container">
        <input
          type="checkbox"
          className="cart-item-checkbox"
          checked={selected}
          onChange={(e) => onSelectChange?.(id, e.target.checked)}
        />
        
        <div className="cart-item-image">
          <img 
            src={product?.image || 'https://via.placeholder.com/80'} 
            alt={product?.name}
          />
        </div>

        <div className="cart-item-details">
          <h4 className="cart-item-name">{product?.name}</h4>
          <p className="cart-item-description">{product?.description}</p>
          <p className="cart-item-price">${price.toFixed(2)}</p>
        </div>

        <div className="cart-item-quantity">
          <Button 
            size="small" 
            variant="ghost"
            onClick={() => handleQuantityChange(-1)}
          >
            −
          </Button>
          <span className="cart-item-quantity-value">{quantity}</span>
          <Button 
            size="small" 
            variant="ghost"
            onClick={() => handleQuantityChange(1)}
          >
            +
          </Button>
        </div>

        <div className="cart-item-subtotal">
          <span className="cart-item-subtotal-label">Subtotal:</span>
          <span className="cart-item-subtotal-value">${subtotal}</span>
        </div>

        <Button 
          size="small" 
          variant="danger"
          onClick={() => onRemove?.(id)}
        >
          Remove
        </Button>
      </div>
    </Card>
  );
};

export default CartItem;
