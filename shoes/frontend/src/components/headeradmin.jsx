import "./style.css"
import { Link } from "react-router-dom"

export const Adminheader = () => {

    const clear = () => {
        localStorage.clear()
    }
    return (
        <header className="admin-header">
            <div className="admin-header-container">
                <nav className="admin-navbar" aria-label="Admin navigation">
                    <Link to="/home" className="admin-header-logo" aria-label="Shoes Store admin home">
                        SHOES<span>ADMIN</span>
                    </Link>

                    <ul className="admin-nav-links">
                        <li><Link to="/dashboard">Dashboard</Link></li>
                        <li><Link to="/brandproduct">Brands</Link></li>
                        <li><Link to="/category">Category</Link></li>
                        <li><Link to="/product">Productlist</Link></li>
                    </ul>

                    <Link to="/login" className="admin-signin" onClick={clear}>Sign In</Link>
                </nav>
            </div>
        </header>
    )
}