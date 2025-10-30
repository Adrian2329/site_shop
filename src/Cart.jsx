import React from 'react';
import { FiX, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import './Cart.css';

const Cart = ({ cartItems, onIncrease, onDecrease, onClose }) => {
  const totalAmount = cartItems.reduce((total, item) => total + (item.newPrice * item.quantity), 0);

  return (
    <div className="cart-modal-overlay">
      <div className="cart-modal">
        {/* Header */}
        <div className="cart-header">
          <div className="cart-title">
            <FiShoppingBag className="cart-icon" />
            <h2>Your Cart</h2>
            <span className="cart-count">({cartItems.length})</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* Cart Items */}
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <FiShoppingBag className="empty-icon" />
              <p>Your cart is empty</p>
              <span>Add some products to get started</span>
            </div>
          ) : (
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.img} alt={item.title} />
                  </div>

                  <div className="item-details">
                    <h4 className="item-title">{item.title}</h4>
                    <p className="item-price">${item.newPrice}</p>

                    <div className="quantity-controls">
                      <button
                        className="qty-btn"
                        onClick={() => onDecrease(item)}
                      >
                        <FiMinus />
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onIncrease(item)}
                      >
                        <FiPlus />
                      </button>
                    </div>
                  </div>

                  <div className="item-total">
                    <p>${(item.newPrice * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span className="total-amount">${totalAmount.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;