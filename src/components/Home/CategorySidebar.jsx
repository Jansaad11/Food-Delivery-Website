import React from 'react';
import './CategorySidebar.css';

export default function CategorySidebar({ categories, activeCategory, onSelectCategory }) {
    return (
        <aside className="category-sidebar">
            <h3 className="sidebar-title">Categories</h3>
            <div className="sidebar-list">
                {categories.map(category => (
                    <button
                        key={category.id}
                        className={`sidebar-item ${activeCategory === category.id ? 'active' : ''}`}
                        onClick={() => onSelectCategory(category.id)}
                    >
                        <span className="sidebar-icon">{category.icon}</span>
                        <span className="sidebar-text">{category.name}</span>
                        {activeCategory === category.id && <div className="active-indicator"></div>}
                    </button>
                ))}
            </div>
        </aside>
    );
}
