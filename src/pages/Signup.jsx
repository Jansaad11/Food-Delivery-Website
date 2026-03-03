import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Facebook, Github } from 'lucide-react';
import './Login.css'; // Reuse the premium styles

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock signup
        console.log("Signup with:", name, email, password);
    };

    return (
        <div className="login-page">
            <div className="login-background"></div>
            <div className="login-container">
                <div className="login-card glass">
                    <div className="login-header">
                        <h2>Create Account</h2>
                        <p>Join us for endless food possibilities</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group">
                            <User className="input-icon" size={20} />
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <Mail className="input-icon" size={20} />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <Lock className="input-icon" size={20} />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <Lock className="input-icon" size={20} />
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="login-btn" style={{ marginTop: '20px' }}>
                            Sign Up <ArrowRight size={20} />
                        </button>
                    </form>

                    <div className="social-login">
                        <p>Or join with</p>
                        <div className="social-icons">
                            <button className="social-btn google">
                                <span className="google-icon">G</span>
                            </button>
                            <button className="social-btn facebook">
                                <Facebook size={20} />
                            </button>
                            <button className="social-btn github">
                                <Github size={20} />
                            </button>
                        </div>
                    </div>

                    <p className="signup-link">
                        Already have an account? <Link to="/login">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
