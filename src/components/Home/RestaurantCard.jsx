import React from 'react';
import { Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import './RestaurantCard.css';

export default function RestaurantCard({ data }) {
    return (
        <Link to={`/restaurant/${data.id}`} className="restaurant-card">
            <div className="card-image-wrapper">
                <img
                    src={data.image}
                    alt={data.name}
                    className="card-image"
                    loading="lazy"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80";
                    }}
                />
                <div className="delivery-time-badge">
                    <Clock size={14} /> {data.deliveryTime}
                </div>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="card-title">{data.name}</h3>
                    <div className="rating">
                        <Star size={16} fill="#FFD700" color="#FFD700" />
                        <span>{data.rating}</span>
                    </div>
                </div>

                <p className="card-tags">{data.tags.join(', ')}</p>

                <div className="card-footer">
                    <span className="delivery-fee">
                        {data.deliveryFee === 'Free' ?
                            <span className="free-delivery">Free Delivery</span> :
                            data.deliveryFee
                        }
                    </span>
                </div>
            </div>
        </Link>
    );
}
