import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import CartSidebar from '../components/Layout/CartSidebar';
import StickyCartBar from '../components/Layout/StickyCartBar';
import MenuItem from '../components/Restaurant/MenuItem';
import { restaurants, homeChefs, vegetableSellers } from '../data/mockData';
import { Star, Clock } from 'lucide-react';
import './RestaurantDetails.css';

export default function RestaurantDetails() {
    const { id } = useParams();
    const restaurant = restaurants.find(r => r.id === parseInt(id))
        || homeChefs.find(c => c.id === parseInt(id))
        || vegetableSellers.find(v => v.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!restaurant) return <div>Restaurant not found</div>;

    return (
        <>
            <Header />
            <main>
                <div className="restaurant-banner" style={{ backgroundImage: `url(${restaurant.image})` }}>
                    <div className="banner-overlay"></div>
                    <div className="container restaurant-info">
                        <h1>{restaurant.name}</h1>
                        <div className="info-badges">
                            <span className="badge"><Star size={16} fill="white" /> {restaurant.rating}</span>
                            <span className="badge"><Clock size={16} /> {restaurant.deliveryTime}</span>
                            <span className="badge">Delivery: {restaurant.deliveryFee}</span>
                        </div>
                        <p className="tags">{restaurant.tags.join(' • ')}</p>
                    </div>
                </div>

                <div className="container menu-section">
                    <h2 className="section-title">Menu</h2>
                    <div className="menu-grid">
                        {restaurant.menu.map(item => (
                            <MenuItem key={item.id} item={item} restaurantId={restaurant.id} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
            <CartSidebar />
            <StickyCartBar />
        </>
    );
}
