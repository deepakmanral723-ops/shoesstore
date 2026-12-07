import "./style.css"
import { Link } from "react-router-dom"

export const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-main">
                <div className="footer-container">
                    <div className="footer-brand">
                        <Link to="/home" className="footer-logo" aria-label="Shoes Store home">
                            SHOES<span>STORE</span>
                        </Link>
                        <p>
                            Discover the perfect pair for every step. Premium styles,
                            trusted brands, and comfort made for every day.
                        </p>
                        <div className="footer-socials" aria-label="Social media links">
                            <span aria-hidden="true">f</span>
                            <span aria-hidden="true">ig</span>
                            <span aria-hidden="true">x</span>
                            <span aria-hidden="true">yt</span>
                        </div>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h3>Shop</h3>
                            <Link to="/shop">Browse collections</Link>
                        </div>

                        <div className="footer-column">
                            <h3>Help</h3>
                            <Link to="/contact">Contact Us</Link>
                        </div>

                        <div className="footer-column">
                            <h3>About</h3>
                            <Link to="/about">Our Story</Link>
                            <Link to="/shop">Shop by category</Link>
                        </div>
                    </div>

                    <div className="footer-newsletter">
                        <h3>Join the movement</h3>
                        <p>Get exclusive offers, new drops, and style updates.</p>
                        <div className="footer-newsletter-form">
                            <label className="footer-newsletter-label" htmlFor="footer-email">Email address</label>
                            <input id="footer-email" type="email" placeholder="Enter your email" />
                            <button type="button" aria-label="Subscribe">
                                <span>Subscribe</span>
                                <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-container footer-bottom-content">
                    <p>© {new Date().getFullYear()} Shoes Store. All rights reserved.</p>
                    <p className="footer-legal-note">Privacy and terms information coming soon.</p>
                </div>
            </div>
        </footer>
    )
}