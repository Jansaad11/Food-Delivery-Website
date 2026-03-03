import React from 'react';
import RestaurantCard from './RestaurantCard';
import './RestaurantList.css';

export default function RestaurantList({ restaurants }) {
    return (
        <div className="restaurant-list">
            {restaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} data={restaurant} />
            ))}
        </div>
    );
}
