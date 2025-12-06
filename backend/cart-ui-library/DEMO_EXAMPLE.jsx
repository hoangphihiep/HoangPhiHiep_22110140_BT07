import React, { useState } from 'react';
import {
  Button,
  Input,
  Card,
  Modal,
  CartList,
  CartItem,
  CartSummary
} from '@phihiep/cart-ui-library';
import '@phihiep/cart-ui-library/dist/cart-ui-library.css';

/**
 * Demo tất cả components trong thư viện
 * Copy file này vào project khác để test
 */
function LibraryDemo() {
  const [showModal, setShowModal] = useState(false);
  const [inputValue, setInputValue] = useState('');
  
  // Mock cart data
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      product: {
        id: 'p1',
        name: 'iPhone 15 Pro Max',
        description: 'Apple iPhone 15 Pro Max 256GB',
        image: 'https://images.unsplash.com/photo-1592286927505-2fd0bb200b81?w=300',
        price: 1199.99,
        stock: 50
      },
      quantity: 2,
      price: 1199.99,
      selected: true
    },
    {
      id: '2',
      product: {
        id: 'p2',
        name: 'MacBook Pro 16"',
        description: 'Apple MacBook Pro 16-inch M3 Max',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300',
        price: 3499.99,
        stock: 20
      },
      quantity: 1,
      price: 3499.99,
      selected: true
    },
    {
      id: '3',
      product: {
        id: 'p3',
        name: 'Sony WH-1000XM5',
        description: 'Wireless Noise Cancelling Headphones',
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300',
        price: 399.99,
        stock: 100
      },
      quantity: 1,
      price: 399.99,
      selected: false
    }
  ]);

  // Handlers
  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(items => items.filter(item => item.id !== itemId));
  };

  const handleSelectItem = (itemId, selected) => {
    setCartItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, selected } : item
      )
    );
  };

  const handleSelectAll = (selected) => {
    setCartItems(items => items.map(item => ({ ...item, selected })));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckout = () => {
    const selectedItems = cartItems.filter(item => item.selected);
    alert(`Checkout ${selectedItems.length} items!`);
  };

  return (
    <div style={{ padding: '40px', background: '#f5f5f5', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>
        🛒 Cart UI Library Demo
      </h1>

      {/* Base Components Demo */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 40px' }}>
        <Card title="Base Components Demo">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Buttons */}
            <div>
              <h3>Buttons</h3>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Button variant="primary" size="small">Primary Small</Button>
                <Button variant="primary" size="medium">Primary Medium</Button>
                <Button variant="primary" size="large">Primary Large</Button>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="ghost">Ghost</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <h3>Inputs</h3>
              <Input
                placeholder="Normal input..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <div style={{ marginTop: '10px' }}>
                <Input
                  type="number"
                  placeholder="Number input..."
                />
              </div>
              <div style={{ marginTop: '10px' }}>
                <Input
                  placeholder="Input with error..."
                  error="This field is required"
                />
              </div>
            </div>

            {/* Modal */}
            <div>
              <h3>Modal</h3>
              <Button onClick={() => setShowModal(true)}>
                Open Modal
              </Button>
              <Modal
                visible={showModal}
                title="Demo Modal"
                onClose={() => setShowModal(false)}
                footer={
                  <>
                    <Button variant="ghost" onClick={() => setShowModal(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={() => setShowModal(false)}>
                      OK
                    </Button>
                  </>
                }
              >
                <p>This is a demo modal with custom footer!</p>
                <Input placeholder="Enter something..." />
              </Modal>
            </div>

            {/* Cards */}
            <div>
              <h3>Cards</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                <Card title="Normal Card">
                  This is a normal card with title.
                </Card>
                <Card hoverable>
                  This is a hoverable card (no title).
                </Card>
                <Card title="Another Card" hoverable>
                  Card with both title and hover effect.
                </Card>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Cart Components Demo */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
          Shopping Cart Demo
        </h2>
        
        <CartList
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onSelectItem={handleSelectItem}
          onSelectAll={handleSelectAll}
          onClearCart={handleClearCart}
          onCheckout={handleCheckout}
        />
      </div>

      {/* Usage Info */}
      <div style={{ maxWidth: '1200px', margin: '40px auto' }}>
        <Card title="🚀 How to Use">
          <pre style={{ background: '#f5f5f5', padding: '16px', borderRadius: '4px', overflow: 'auto' }}>
{`// Install
npm install @phihiep/cart-ui-library

// Import
import { CartList, Button } from '@phihiep/cart-ui-library';
import '@phihiep/cart-ui-library/dist/cart-ui-library.css';

// Use
<Button variant="primary">Click me</Button>
<CartList items={cartItems} ... />
`}
          </pre>
        </Card>
      </div>
    </div>
  );
}

export default LibraryDemo;
