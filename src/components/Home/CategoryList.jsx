import React from 'react';
import './CategoryList.css';

export default function CategoryList({ categories, activeCategory, onSelectCategory }) {
    return (
        <div className="category-list-container">
            <div className="category-list">
                {categories.map(category => (
                    <button
                        key={category.id}
                        className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
                        onClick={() => onSelectCategory(category.id)}
                    >
                        <span className="category-icon">{category.icon}</span>
                        <span className="category-name">{category.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
