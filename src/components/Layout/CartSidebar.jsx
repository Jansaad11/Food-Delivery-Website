import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CartSidebar.css';

export default function CartSidebar() {
    const {
        cartItems,
        cartTotal,
        updateQuantity,
        removeFromCart,
        isCartOpen,
        toggleCart
    } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            <div className="cart-overlay" onClick={toggleCart}></div>
            <aside className="cart-sidebar">
                <div className="cart-header">
                    <h2>Your Order</h2>
                    <button className="close-btn" onClick={toggleCart}>
                        <X size={24} />
                    </button>
                </div>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your cart is empty</p>
                            <button className="btn btn-primary" onClick={toggleCart}>Start Browsing</button>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                                <div className="cart-controls">
                                    <div className="qty-controls">
                                        <button onClick={() => updateQuantity(item.id, -1)}>
                                            <Minus size={14} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)}>
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total (incl. tax)</span>
                            <span className="total-amount">${cartTotal.toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="btn btn-primary checkout-btn" onClick={toggleCart}>
                            Checkout
                        </Link>
                    </div>
                )}
            </aside>
        </>
    );
}
