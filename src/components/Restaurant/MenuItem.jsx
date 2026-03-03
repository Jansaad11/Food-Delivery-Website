import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './MenuItem.css';

export default function MenuItem({ item, restaurantId }) {
    const { addToCart } = useCart();

    return (
        <div className="menu-item">
            <div className="menu-item-content">
                <h3 className="menu-item-name">{item.name}</h3>
                <p className="menu-item-desc">{item.description}</p>
                <div className="menu-item-footer">
                    <span className="menu-item-price">${item.price.toFixed(2)}</span>
                    <button
                        className="btn btn-primary add-btn"
                        onClick={() => addToCart(item, restaurantId)}
                    >
                        <Plus size={16} /> Add
                    </button>
                </div>
            </div>
            {item.image && (
                <div className="menu-item-image-wrapper">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="menu-item-image"
                        loading="lazy"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80";
                        }}
                    />
                </div>
            )}
        </div>
    );
}
