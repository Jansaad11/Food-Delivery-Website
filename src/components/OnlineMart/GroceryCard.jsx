import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function GroceryCard({ item }) {
    const { addToCart } = useCart();

    const handleAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(item);
    };

    return (
        <div style={{
            background: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            transition: 'transform 0.2s',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            cursor: 'pointer'
        }}
            className="grocery-card"
        >
            <div style={{ height: '140px', overflow: 'hidden' }}>
                <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>

            <div style={{ padding: '0.8rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: '600', color: '#333' }}>
                    {item.name}
                </h4>

                <p style={{ margin: '0 0 0.8rem 0', fontSize: '0.8rem', color: '#777', lineHeight: '1.2' }}>
                    {item.description}
                </p>

                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '700', color: '#333' }}>${item.price}</span>

                    <button
                        onClick={handleAdd}
                        style={{
                            background: 'var(--primary-color)',
                            color: 'white',
                            border: 'none',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                        }}
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
