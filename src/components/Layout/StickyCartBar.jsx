import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './StickyCartBar.css';

export default function StickyCartBar() {
    const { cartItems, cartTotal, cartCount, isCartOpen } = useCart();

    if (cartItems.length === 0 || isCartOpen) return null;

    return (
        <div className="sticky-cart-bar">
            <div className="sticky-cart-info">
                <div className="sticky-cart-count">
                    <ShoppingBag size={20} />
                    <span>{cartCount}</span>
                </div>
                <span className="sticky-cart-total">${cartTotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary sticky-checkout-btn">
                Checkout
            </Link>
        </div>
    );
}
