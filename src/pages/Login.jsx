import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Facebook, Github } from 'lucide-react';
import './Login.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock login - just navigate home or show success
        console.log("Login with:", email, password);
    };

    return (
        <div className="login-page">
            <div className="login-background"></div>
            <div className="login-container">
                <div className="login-card glass">
                    <div className="login-header">
                        <h2>Welcome Back</h2>
                        <p>Sign in to continue your delicious journey</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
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

                        <div className="form-actions">
                            <label className="remember-me">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="forgot-password">Forgot Password?</a>
                        </div>

                        <button type="submit" className="login-btn">
                            Sign In <ArrowRight size={20} />
                        </button>
                    </form>

                    <div className="social-login">
                        <p>Or continue with</p>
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
                        Don't have an account? <Link to="/signup">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
