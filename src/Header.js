import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
    FiSearch,
    FiUser,
    FiShoppingBag,
    FiHeart,
    FiShield,
    FiTruck,
    FiLogOut
} from 'react-icons/fi';

import './Header.css';
const Header = ({
    cartCount = 0,
    wishlistCount = 0,
    user = null,
    onLogout
}) => {
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim() !== '') {
            navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
        } else {
            navigate('/shop');
        }
    };

    return (
        <>
            <div className="scroll-container">
                <marquee>
                    Free shipping. Easy Exchange Available. 200/- Advanced Required for Confirmation
                </marquee>
            </div>

            <div className="header-container">
                <div className="logo-container">
                    <Link to="/">
                        <img
                            height="75px"
                            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
                            alt="Shopping Zone Logo"
                        />
                    </Link>
                </div>

                <div className="menu">
                    <Link to="/">HOME</Link>
                    <Link to="/shop">SHOP</Link>
                    <Link to="/category">CATEGORY</Link>
                </div>

                <div className="icons">
                    <form onSubmit={handleSearch} className="search-box">
                        <input
                            type="text"
                            placeholder="Search products"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <button type="submit" aria-label="Search">
                            <FiSearch />
                        </button>
                    </form>

                    {user ? (
                        <>
                            <Link to="/profile" title="My Profile">
                                <FiUser />
                            </Link>

                            <button
                                type="button"
                                onClick={onLogout}
                                title="Logout"
                                style={{
                                    border: 'none',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    color: 'inherit',
                                    fontSize: '20px'
                                }}
                            >
                                <FiLogOut />
                            </button>
                        </>
                    ) : (
                        <Link to="/login" title="Login">
                            <FiUser />
                        </Link>
                    )}

                    <Link to="/wishlist" className="bag-icon" title="Wishlist">
                        <FiHeart />
                        <span>{wishlistCount}</span>
                    </Link>

                    <Link to="/cart" className="bag-icon" title="Cart">
                        <FiShoppingBag />
                        <span>{cartCount}</span>
                    </Link>

                    <Link
                        to="/add-product"
                        className="add-link"
                        title="Add Product"
                    >
                        +
                    </Link>

                    <Link
                        to="/admin"
                        className="admin-icon"
                        title="Admin Dashboard"
                    >
                        <FiShield />
                    </Link>

                    
                   
                </div>
            </div>
        </>
    );
};

export default Header;