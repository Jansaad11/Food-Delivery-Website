import React from 'react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h2 className="logo">FoodOrder</h2>
                    <p>© 2024 FoodOrder Inc.</p>
                </div>

                <div className="footer-links">
                    <div className="link-group">
                        <h3>About</h3>
                        <a href="#">Company</a>
                        <a href="#">Careers</a>
                        <a href="#">Blog</a>
                    </div>
                    <div className="link-group">
                        <h3>Support</h3>
                        <a href="#">Help Center</a>
                        <a href="#">Contact Us</a>
                        <a href="#">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
