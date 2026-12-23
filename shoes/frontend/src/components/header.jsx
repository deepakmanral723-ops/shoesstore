import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import "./style.css"
import { Context } from "./context"
import Swal from "sweetalert2"

export const Header = () => {
    const { userid, cartRevision } = useContext(Context)
    const [list, setlist] = useState([])

    const Clear = () => {
        localStorage.clear()
    }

    const Cartitems = async () => {
        if (!userid) return

        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/checkout/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setlist(res.data)
            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }
    }
    useEffect(() => { Cartitems() }, [userid, cartRevision])

    return (
        <header className="site-header">
            <div className="header-container">
                <nav className="navbar" aria-label="Main navigation">
                    <Link to="/home" className="header-logo" aria-label="Shoes Store home">
                        SHOES<span>STORE</span>
                    </Link>

                    <ul className="nav-links">
                        <li><Link to="/home">Home</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/orderlist">Orders</Link></li>
                    </ul>

                    <div className="header-actions">
                        <label className="header-search">
                            <span className="header-search-label">Search</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="11" cy="11" r="6.5"></circle>
                                <path d="M16 16l4 4"></path>
                            </svg>
                            <input type="search" placeholder="Search" aria-label="Search products" />
                        </label>

                        <Link to="/wishlist" className="header-icon-button" aria-label="Wishlist">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.3l7.7-7.8a5.5 5.5 0 0 0 1.1-8.9z"></path>
                            </svg>
                        </Link>

                        <Link to="/checkout" className="header-icon-button header-cart" aria-label="Shopping cart">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="9" cy="20" r="1"></circle>
                                <circle cx="18" cy="20" r="1"></circle>
                                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"></path>
                            </svg>

                            {
                                list.length > 0 && (
                                    <span className="header-cart-count">{list.length}</span>
                                )
                            }
                        </Link>

                        <Link to="/login" className="header-login" onClick={Clear}>Sign In</Link>
                    </div>
                </nav>
            </div>
        </header>
    )
}