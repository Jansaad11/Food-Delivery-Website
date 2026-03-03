import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { restaurants } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import StickyCartBar from '../components/Layout/StickyCartBar';
import './Checkout.css';

export default function Checkout() {
    const { cartItems, cartTotal } = useCart();
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [upsellItems, setUpsellItems] = useState([]);

    // Calculate costs
    const taxRate = 0.13; // 13% tax
    const platformFee = 49.00; // Fixed fee in currency units (assuming PKR or generic currency)
    const subtotal = cartTotal;
    const taxAmount = subtotal * taxRate;
    const grandTotal = subtotal + taxAmount + platformFee;

    // Simulate Upselling Recommendation
    useEffect(() => {
        // Pick random items from random restaurants for now
        // In a real app, this would be based on current cart items' restaurant
        const allItems = restaurants.flatMap(r => r.menu);
        const shuffled = allItems.sort(() => 0.5 - Math.random());
        setUpsellItems(shuffled.slice(0, 5));
    }, []);

    if (cartItems.length === 0) {
        return (
            <>
                <Header />
                <div className="empty-checkout">
                    <h2>Your cart is empty</h2>
                    <p>Add some items to proceed to checkout.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Home</button>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="checkout-page">
                <div className="container checkout-layout">

                    {/* LEFT COLUMN: Details & Payment */}
                    <div className="checkout-main">
                        <section className="checkout-section upsell-section">
                            <h2 className="section-title">Complete your meal</h2>
                            <p className="upsell-subtitle">People also added these</p>
                            <div className="upsell-list">
                                {upsellItems.map(item => (
                                    <div key={item.id} className="upsell-card">
                                        <div className="upsell-img">
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className="upsell-info">
                                            <h4>{item.name}</h4>
                                            <span>${item.price}</span>
                                            <button className="btn btn-sm btn-outline-primary">Add</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="checkout-section">
                            <h2 className="section-title">Delivery Details</h2>
                            <form className="delivery-form" onSubmit={(e) => e.preventDefault()}>
                                <input type="text" placeholder="Full Name" className="form-input" required />
                                <input type="tel" placeholder="Phone Number" className="form-input" required />
                                <input type="text" placeholder="Address / Street" className="form-input full-width" required />
                                <input type="text" placeholder="City" className="form-input" required />
                            </form>
                        </section>

                        <section className="checkout-section">
                            <h2 className="section-title">Payment Method</h2>
                            <div className="payment-options">
                                <label className={`payment-card ${paymentMethod === 'easypaisa' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="easypaisa"
                                        checked={paymentMethod === 'easypaisa'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">EasyPaisa</span>
                                </label>

                                <label className={`payment-card ${paymentMethod === 'jazzcash' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="jazzcash"
                                        checked={paymentMethod === 'jazzcash'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">JazzCash</span>
                                </label>

                                <label className={`payment-card ${paymentMethod === 'card' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="card"
                                        checked={paymentMethod === 'card'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">Credit/Debit Card</span>
                                </label>

                                <label className={`payment-card ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">Cash on Delivery</span>
                                </label>

                                <label className={`payment-card ${paymentMethod === 'wallet' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="wallet"
                                        checked={paymentMethod === 'wallet'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">FoodOrder Wallet</span>
                                </label>
                            </div>
                        </section>
                    </div>

                    {/* RIGHT COLUMN: Order Summary */}
                    <div className="checkout-sidebar">
                        <div className="order-summary-card">
                            <h3>Order Summary</h3>
                            <div className="summary-items">
                                {cartItems.map(item => (
                                    <div key={item.id} className="summary-item">
                                        <span>{item.quantity}x {item.name}</span>
                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <hr className="divider" />

                            <div className="cost-breakdown">
                                <div className="cost-row">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="cost-row">
                                    <span>Tax (13%)</span>
                                    <span>${taxAmount.toFixed(2)}</span>
                                </div>
                                <div className="cost-row">
                                    <span>Platform Fee</span>
                                    <span>${platformFee.toFixed(2)}</span>
                                </div>
                                <div className="cost-row total-row">
                                    <span>Total</span>
                                    <span>${grandTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <button className="btn btn-primary btn-block place-order-btn">
                                Place Order
                            </button>
                        </div>
                    </div>

                </div>
            </main>
            <Footer />
            <StickyCartBar />
        </>
    );
}
