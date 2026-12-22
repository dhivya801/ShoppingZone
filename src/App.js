
import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import {
    Container,
    Typography,
    Card,
    CardMedia,
    CardContent,
    Button,
    Box
} from '@mui/material';

import Header from './Header';
import Footer from './Footer';
import Home, { trendingProducts } from './Home';
import Shop, { productData } from './Shop';
import AddProduct from './AddProduct';
import Cart from './Cart';
import Login from './Login';
import AdminDashboard from './AdminDashboard';
import Category from './Category';
import OrderTracking from './OrderTracking';

const API = 'https://shoppingzone-backend-i9u5.onrender.com';

const getUserStorageKey = (user) => {
    if (!user) {
        return 'shopease_guest';
    }

    return user.id || user._id || user.email;
};

const getSavedItems = (key) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        return [];
    }
};

const Wishlist = ({ wishlist, removeFromWishlist, addToCart }) => {
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>

            <Typography variant="h4" fontWeight="bold" mb={3}>
                ❤️ My Wishlist
            </Typography>

            {wishlist.length === 0 ? (

                <Box textAlign="center" py={5}>

                    <Typography variant="h6" mb={2}>
                        Your wishlist is empty
                    </Typography>

                    <Button component={Link} to="/shop" variant="contained">
                        Explore Products
                    </Button>

                </Box>

            ) : (

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                        gap: 3
                    }}
                >

                    {wishlist.map((product) => (

                        <Card key={product._id || product.id}>

                            <CardMedia
                                component="img"
                                height="220"
                                image={product.image}
                                alt={product.name}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src =
                                        'https://placehold.co/400x400?text=Product';
                                }}
                            />

                            <CardContent>

                                <Typography fontWeight="bold">
                                    {product.name}
                                </Typography>

                                <Typography color="primary" fontWeight="bold" my={1}>
                                    ₹{product.discountedPrice || product.price}
                                </Typography>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{ mb: 1 }}
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Cart
                                </Button>

                                <Button
                                    fullWidth
                                    color="error"
                                    variant="outlined"
                                    onClick={() =>
                                        removeFromWishlist(product._id || product.id)
                                    }
                                >
                                    Remove
                                </Button>

                            </CardContent>

                        </Card>

                    ))}

                </Box>

            )}

        </Container>
    );
};

function App() {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);

    const [currentUser, setCurrentUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('shopease_user')) || null;
        } catch (error) {
            return null;
        }
    });

    const [cart, setCart] = useState(() => {
        let user = null;

        try {
            user = JSON.parse(localStorage.getItem('shopease_user')) || null;
        } catch (error) {
            user = null;
        }

        const key = getUserStorageKey(user);

        return getSavedItems(`shopease_cart_${key}`);
    });

    const [wishlist, setWishlist] = useState(() => {

        let user = null;

        try {
            user = JSON.parse(localStorage.getItem('shopease_user')) || null;
        } catch (error) {
            user = null;
        }

        const key = getUserStorageKey(user);

        return getSavedItems(`shopease_wishlist_${key}`);

    });

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        const updateUser = () => {

            let user = null;

            try {
                user = JSON.parse(localStorage.getItem('shopease_user')) || null;
            } catch (error) {
                user = null;
            }

            const key = getUserStorageKey(user);

            setCurrentUser(user);

            setCart(getSavedItems(`shopease_cart_${key}`));

            setWishlist(getSavedItems(`shopease_wishlist_${key}`));

        };

        window.addEventListener('shopease-user-changed', updateUser);

        return () => {
            window.removeEventListener('shopease-user-changed', updateUser);
        };

    }, []);

    useEffect(() => {

        const key = getUserStorageKey(currentUser);

        localStorage.setItem(
            `shopease_cart_${key}`,
            JSON.stringify(cart)
        );

    }, [cart, currentUser]);

    useEffect(() => {

        const key = getUserStorageKey(currentUser);

        localStorage.setItem(
            `shopease_wishlist_${key}`,
            JSON.stringify(wishlist)
        );

    }, [wishlist, currentUser]);

    const getProducts = useCallback(async () => {

        try {

            const homeProducts = trendingProducts.map((product) => ({
                ...product,
                sourceKey: `home-${product.id}`
            }));

            const shopProducts = productData.map((product) => ({
                ...product,
                sourceKey: `shop-${product.id}`
            }));

            await axios.post(`${API}/seed-products`, {
                products: [...homeProducts, ...shopProducts]
            });

        } catch (err) {

            console.log('Product seeding error:', err);

        }

        try {

            const res = await axios.get(`${API}/add`);

            const updatedProducts = Array.isArray(res.data)
                ? res.data
                : res.data.products || [];

            setProducts(updatedProducts);

        } catch (err) {

            console.log('Products loading error:', err);

        }

    }, []);

    useEffect(() => {
        getProducts();
    }, [getProducts]);

    const getUserOrders = useCallback(async () => {

        if (!currentUser || !currentUser.email) {

            setOrders([]);

            return;

        }

        try {

            const res = await axios.get(`${API}/orders`);

            const allOrders = Array.isArray(res.data)
                ? res.data
                : res.data.orders || [];

            setOrders(
                allOrders.filter(
                    (order) =>
                        order.email?.toLowerCase() ===
                        currentUser.email.toLowerCase()
                )
            );

        } catch (error) {

            console.log('User orders loading error:', error);

            setOrders([]);

        }

    }, [currentUser]);

    useEffect(() => {
        getUserOrders();
    }, [getUserOrders]);

    const addToCart = (product) => {

        const productId = product._id || product.id;

        setCart((prevCart) => {

            const existing = prevCart.find(
                (item) => (item._id || item.id) === productId
            );

            if (existing) {

                return prevCart.map((item) =>
                    (item._id || item.id) === productId
                        ? {
                            ...item,
                            quantity: (item.quantity || 1) + 1
                        }
                        : item
                );

            }

            return [...prevCart, { ...product, quantity: 1 }];

        });

        alert('Product added to cart');

    };

    const removeFromCart = (id) => {

        setCart((prevCart) =>
            prevCart.filter((item) => (item._id || item.id) !== id)
        );

    };

    const buyNow = (product) => {

        setCart([{ ...product, quantity: 1 }]);

        navigate('/cart', {
            state: {
                checkout: true
            }
        });

    };

    const addToWishlist = (product) => {

        const productId = product._id || product.id;

        setWishlist((prevWishlist) => {

            const alreadyAdded = prevWishlist.some(
                (item) => (item._id || item.id) === productId
            );

            if (alreadyAdded) {
                return prevWishlist;
            }

            return [...prevWishlist, product];

        });

    };

    const removeFromWishlist = (id) => {

        setWishlist((prevWishlist) =>
            prevWishlist.filter((item) => (item._id || item.id) !== id)
        );

    };

    const handleLogout = () => {

        localStorage.removeItem('shopease_user');

        setCurrentUser(null);

        setCart(getSavedItems('shopease_cart_guest'));

        setWishlist(getSavedItems('shopease_wishlist_guest'));

        setOrders([]);

        window.dispatchEvent(new Event('shopease-user-changed'));

        navigate('/login');

    };

    const cartCount = cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    return (

        <>

            <Header
                cartCount={cartCount}
                wishlistCount={wishlist.length}
                user={currentUser}
                onLogout={handleLogout}
            />

            <Routes>

                <Route
                    path="/"
                    element={
                        <Home
                            products={products}
                            addToCart={addToCart}
                            buyNow={buyNow}
                            cartCount={cartCount}
                        />
                    }
                />

                <Route
                    path="/shop"
                    element={
                        <Shop
                            products={products}
                            addToCart={addToCart}
                            buyNow={buyNow}
                            cart={cart}
                            wishlist={wishlist}
                            addToWishlist={addToWishlist}
                            removeFromWishlist={removeFromWishlist}
                        />
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <AdminDashboard
                            products={products}
                            onProductsChanged={getProducts}
                        />
                    }
                />

                <Route
                    path="/wishlist"
                    element={
                        <Wishlist
                            wishlist={wishlist}
                            removeFromWishlist={removeFromWishlist}
                            addToCart={addToCart}
                        />
                    }
                />

                <Route
                    path="/add-product"
                    element={
                        <AddProduct onProductAdded={getProducts} />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cart={cart}
                            removeFromCart={removeFromCart}
                            user={currentUser}
                            onOrderPlaced={(newOrder) => {

                                setOrders((prevOrders) => [
                                    newOrder,
                                    ...prevOrders
                                ]);

                            }}
                            clearCart={() => setCart([])}
                        />
                    }
                />

                <Route
                    path="/track-order"
                    element={<OrderTracking />}
                />

                <Route
                    path="/login"
                    element={
                        <Login
                            user={currentUser}
                            cart={cart}
                            wishlist={wishlist}
                            orders={orders}
                            onLogout={handleLogout}
                        />
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <Login
                            user={currentUser}
                            cart={cart}
                            wishlist={wishlist}
                            orders={orders}
                            onLogout={handleLogout}
                        />
                    }
                />

                <Route
                    path="/category"
                    element={<Category />}
                />

            </Routes>

            <Footer />

        </>

    );

}

export default App;