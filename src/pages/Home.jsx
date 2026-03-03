import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import HeroSection from '../components/Home/HeroSection';
import RestaurantList from '../components/Home/RestaurantList';
import CategorySidebar from '../components/Home/CategorySidebar';
import CartSidebar from '../components/Layout/CartSidebar';
import StickyCartBar from '../components/Layout/StickyCartBar';
import GroceryGrid from '../components/OnlineMart/GroceryGrid';
import { restaurants, categories, homeChefs, vegetableSellers, groceryItems } from '../data/mockData';

export default function Home() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    const [searchParams] = useSearchParams();
    const typeParam = searchParams.get('type') || 'delivery';

    const filteredRestaurants = restaurants.filter(restaurant => {
        const matchesCategory = activeCategory === 'all' || restaurant.category === activeCategory;
        const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            restaurant.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

        let matchesType = true;
        if (typeParam === 'pickup') {
            matchesType = restaurant.pickup === true;
        }

        return matchesCategory && matchesSearch && matchesType;
    });

    return (
        <>
            <Header />
            <main>
                <HeroSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <div style={{ display: 'flex', width: '100%', marginTop: '2rem' }}>

                    {/* Left Sidebar */}
                    <CategorySidebar
                        categories={categories}
                        activeCategory={activeCategory}
                        onSelectCategory={setActiveCategory}
                    />

                    {/* Main Content Area */}
                    <div style={{ flex: 1, paddingLeft: '2rem' }}>
                        <div className="container">
                            {typeParam === 'delivery' || typeParam === 'pickup' ? (
                                <section>
                                    <h2 className="section-title">
                                        {activeCategory === 'all' ? (typeParam === 'pickup' ? 'Pickup near you' : 'Popular near you') : `${categories.find(c => c.id === activeCategory)?.name} Restaurants`}
                                    </h2>

                                    {filteredRestaurants.length > 0 ? (
                                        <RestaurantList restaurants={filteredRestaurants} />
                                    ) : (
                                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-light)' }}>
                                            <h3>No restaurants found</h3>
                                            <p>Try changing your category or search term.</p>
                                        </div>
                                    )}
                                </section>
                            ) : null}

                            {typeParam === 'delivery' && (
                                <section style={{ marginTop: '3rem', marginBottom: '3rem' }}>
                                    <h2 className="section-title">Home Chefs</h2>
                                    <p style={{ marginBottom: '1.5rem', color: '#666' }}>Authentic homemade food from local chefs</p>
                                    <RestaurantList restaurants={homeChefs} />
                                </section>
                            )}

                            {(typeParam === 'shops') && (
                                <section style={{ marginTop: '3rem', marginBottom: '3rem' }}>
                                    <h2 className="section-title">Fresh Vegetables & Shops</h2>
                                    <p style={{ marginBottom: '1.5rem', color: '#666' }}>Marketplaces and local sellers</p>
                                    <RestaurantList restaurants={vegetableSellers} />
                                </section>
                            )}

                            {typeParam === 'onlinemart' && (
                                <section style={{ marginTop: '2rem', marginBottom: '3rem' }}>
                                    <h2 className="section-title">Online Mart</h2>
                                    <p style={{ marginBottom: '1.5rem', color: '#666' }}>Daily essentials delivered in minutes</p>
                                    <GroceryGrid items={groceryItems} />
                                </section>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
            <CartSidebar />
            <StickyCartBar />
        </>
    );
}
