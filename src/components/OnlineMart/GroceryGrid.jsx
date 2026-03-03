import React from 'react';
import GroceryCard from './GroceryCard';

export default function GroceryGrid({ items }) {
    if (!items || items.length === 0) {
        return <div style={{ padding: '2rem', textAlign: 'center' }}>No grocery items found.</div>;
    }

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)', // 6 items per row as requested
            gap: '1.5rem',
            padding: '1rem 0'
        }}>
            {items.map(item => (
                <GroceryCard key={item.id} item={item} />
            ))}
        </div>
    );
}
