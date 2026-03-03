import React from 'react';
import { ShoppingBag, Search, MapPin } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link, useSearchParams } from 'react-router-dom';
import './Header.css';

export default function Header() {
    const { cartCount, toggleCart } = useCart();
    const [searchParams] = useSearchParams();
    const currentType = searchParams.get('type') || 'delivery';

    const isActive = (type) => currentType === type ? 'nav-tab active' : 'nav-tab';

    return (
        <header className="header">
            <div className="container header-content">
                <Link to="/" className="logo">
                    FoodOrder
                </Link>

                {/* Location Mock */}
                <div className="location-selector">
                    <MapPin size={18} />
                    <span>New York, NY</span>
                </div>

                <div className="header-actions">
                    <button className="icon-btn" aria-label="Search">
                        <Search size={22} />
                    </button>

                    <button className="cart-btn" onClick={toggleCart} aria-label="Cart">
                        <ShoppingBag size={22} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </button>

                    <Link to="/login" className="btn btn-outline" style={{ marginLeft: '1rem', textDecoration: 'none' }}>
                        Log in
                    </Link>
                </div>
            </div>

            {/* Sub-Header Navigation */}
            <div className="header-tabs">
                <div className="container">
                    <nav className="nav-tabs">
                        <Link to="/?type=delivery" className={isActive('delivery')}>Delivery</Link>
                        <Link to="/?type=pickup" className={isActive('pickup')}>Pickup</Link>
                        <span className="nav-divider">|</span>
                        <Link to="/?type=onlinemart" className={isActive('onlinemart')}>Online Mart</Link>
                        <Link to="/?type=shops" className={isActive('shops')}>Shops</Link>
                        <Link to="/?type=caterers" className={isActive('caterers')}>Caterers</Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}
