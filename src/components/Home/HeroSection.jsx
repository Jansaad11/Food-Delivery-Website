import React from 'react';
import './HeroSection.css';

export default function HeroSection({ searchTerm, setSearchTerm }) {
    return (
        <section className="hero">
            <div className="container hero-content">
                <h1 className="hero-title">It's the food and groceries you love, delivered</h1>
                <div className="hero-search">
                    <input
                        type="text"
                        placeholder="Search for restaurants, cuisines..."
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="btn btn-primary search-btn">Search</button>
                </div>
            </div>
        </section>
    );
}
