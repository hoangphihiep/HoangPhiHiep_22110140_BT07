import React, { useState } from 'react';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';
import Button from '../Button/Button';
import Modal from '../Modal/Modal';
import './CartList.css';

/**
 * CartList Component - Complete cart management
 * @param {Array} items - Cart items
 * @param {function} onUpdateQuantity - Update quantity handler
 * @param {function} onRemoveItem - Remove item handler
 * @param {function} onSelectItem - Select item handler
 * @param {function} onSelectAll - Select all items handler
 * @param {function} onClearCart - Clear cart handler
 * @param {function} onCheckout - Checkout handler
 */
const CartList = ({ 
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onSelectItem,
  onSelectAll,
  onClearCart,
  onCheckout,
  ...props 
}) => {
  const [showClearModal, setShowClearModal] = useState(false);

  const selectedItems = items.filter(item => item.selected);
  const allSelected = items.length > 0 && selectedItems.length === items.length;
  
  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const selectedTotal = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSelectAll = (e) => {
    onSelectAll?.(e.target.checked);
  };

  const handleClearCart = () => {
    onClearCart?.();
    setShowClearModal(false);
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div className="cart-list-container" {...props}>
      <div className="cart-list-header">
        <div className="cart-list-select-all">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={handleSelectAll}
          />
          <span>Select All ({items.length} items)</span>
        </div>
        
        <Button 
          variant="danger" 
          size="small"
          onClick={() => setShowClearModal(true)}
        >
          Clear Cart
        </Button>
      </div>

      <div className="cart-list-content">
        <div className="cart-list-items">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={onUpdateQuantity}
              onRemove={onRemoveItem}
              onSelectChange={onSelectItem}
            />
          ))}
        </div>

        <div className="cart-list-summary">
          <CartSummary
            totalAmount={totalAmount}
            selectedTotal={selectedTotal}
            itemCount={items.length}
            selectedCount={selectedItems.length}
            onCheckout={onCheckout}
          />
        </div>
      </div>

      <Modal
        visible={showClearModal}
        title="Clear Cart"
        onClose={() => setShowClearModal(false)}
        footer={
          <>
            <Button 
              variant="ghost" 
              onClick={() => setShowClearModal(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={handleClearCart}
            >
              Clear All
            </Button>
          </>
        }
      >
        <p>Are you sure you want to clear all items from your cart?</p>
      </Modal>
    </div>
  );
};

export default CartList;
