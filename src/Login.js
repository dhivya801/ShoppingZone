
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Avatar,
    Grid,
    Divider,
    Alert,
    Chip,
    CircularProgress
} from '@mui/material';

import {
    FiGrid,
    FiUser,
    FiShoppingBag,
    FiHeart,
    FiPackage,
    FiLogOut,
    FiMail,
    FiArrowRight,
    FiMenu,
    FiX,
    FiTruck
} from 'react-icons/fi';

import './Login.css';

const API = 'http://localhost:5000';

const steps = [
    'Order Received',
    'Processing',
    'Dispatched',
    'Out for Delivery',
    'Delivered'
];

function Login({
    user,
    cart = [],
    wishlist = [],
    orders = [],
    onLogout
}) {

    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [activePage, setActivePage] = useState('dashboard');
    const [mobileMenu, setMobileMenu] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [expandedOrderId, setExpandedOrderId] = useState('');
    const [trackingOrder, setTrackingOrder] = useState(null);
    const [trackingLoading, setTrackingLoading] = useState(false);
    const [trackingError, setTrackingError] = useState('');

    const currentUser = user ||
        JSON.parse(localStorage.getItem('shopease_user') || 'null');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setLoading(true);

        try {

            const url = isLogin
                ? `${API}/auth/login`
                : `${API}/auth/register`;

            const response = await axios.post(url, formData);

            if (!response.data.success) {
                setError(response.data.message || 'Login failed');
                return;
            }

            const loggedUser = response.data.user;

            localStorage.setItem(
                'shopease_user',
                JSON.stringify(loggedUser)
            );

            window.dispatchEvent(
                new Event('shopease-user-changed')
            );

            navigate('/profile');

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Unable to connect to server. Please try again.'
            );

        } finally {

            setLoading(false);

        }
    };
    const handleLogout = () => {

        if (onLogout) {
            onLogout();
        } else {

            localStorage.removeItem('shopease_user');

            window.dispatchEvent(
                new Event('shopease-user-changed')
            );

            navigate('/login');
        }
    };

    if (!currentUser) {

        return (

            <Box className="shop-login-page">

                <Paper className="shop-login-card">

                    <Box className="shop-login-brand">

                       

                        <Typography>
                            YOUR STYLE. YOUR CHOICE.
                        </Typography>

                    </Box>

                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        textAlign="center"
                        mt={4}
                    >
                        {isLogin ? 'Welcome Back!' : 'Create Account'}
                    </Typography>

                    <Typography
                        textAlign="center"
                        color="text.secondary"
                        mt={1}
                        mb={3}
                    >
                        {isLogin
                            ? 'Login to access your account'
                            : 'Join us and discover your style'}
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit}>

                        {!isLogin && (

                            <TextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                margin="normal"
                            />

                        )}

                        <TextField
                            fullWidth
                            label="Email Address"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            margin="normal"
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            margin="normal"
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            className="shop-login-button"
                        >
                            {loading
                                ? 'Please wait...'
                                : isLogin
                                    ? 'LOGIN'
                                    : 'CREATE ACCOUNT'}
                        </Button>

                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Typography textAlign="center">
                        {isLogin
                            ? "Don't have an account?"
                            : 'Already have an account?'}
                    </Typography>

                    <Button
                        fullWidth
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                        className="shop-switch-button"
                    >
                        {isLogin ? 'REGISTER NOW' : 'LOGIN NOW'}
                    </Button>

                </Paper>

            </Box>

        );
    }
    const myOrders = orders.filter(
        (order) =>
            order.email?.toLowerCase() ===
            currentUser.email?.toLowerCase()
    );

    const formatDate = (date) => {

        if (!date) {
            return 'N/A';
        }

        return new Date(date).toLocaleDateString('en-IN');

    };

    const getActiveStep = (progress) => {

        if (progress === 'Cancelled') {
            return -1;
        }

        const index = steps.indexOf(progress || 'Order Received');

        return index === -1 ? 0 : index;

    };

    const handleTrackOrder = async (orderId) => {

        if (expandedOrderId === orderId) {

            setExpandedOrderId('');
            setTrackingOrder(null);
            setTrackingError('');
            return;

        }

        setExpandedOrderId(orderId);
        setTrackingOrder(null);
        setTrackingError('');
        setTrackingLoading(true);

        try {

            const response = await axios.get(
                `${API}/orders/${encodeURIComponent(orderId)}`
            );

            console.log('Tracking Response:', response.data);

            if (response.data.success && response.data.order) {

                setTrackingOrder(response.data.order);

            } else {

                setTrackingError(
                    response.data.message || 'Order details not found'
                );

            }

        } catch (err) {

            console.log('Tracking Error:', err);

            setTrackingError(
                err.response?.data?.message ||
                'Unable to load order details. Please try again.'
            );

        } finally {

            setTrackingLoading(false);

        }

    };

    const menuItems = [
        {
            name: 'Dashboard',
            value: 'dashboard',
            icon: <FiGrid />
        },
        {
            name: 'My Profile',
            value: 'profile',
            icon: <FiUser />
        },
        {
            name: 'My Orders',
            value: 'orders',
            icon: <FiPackage />
        },
        {
            name: 'My Wishlist',
            value: 'wishlist',
            icon: <FiHeart />
        },
        {
            name: 'My Cart',
            value: 'cart',
            icon: <FiShoppingBag />
        }
    ];

    const changePage = (page) => {
        setActivePage(page);
        setMobileMenu(false);
    };

    const firstName = currentUser.name
        ? currentUser.name.split(' ')[0]
        : 'User';

    return (

        <Box className="shop-dashboard">

        
            <Button
                className="shop-mobile-menu"
                onClick={() => setMobileMenu(!mobileMenu)}
            >
                {mobileMenu ? <FiX /> : <FiMenu />}
            </Button>

           

            <Box className={`shop-sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>

                <Box className="shop-sidebar-logo">
                    <Typography><b>FASHION & LIFESTYLE</b></Typography>
                </Box>

                <Typography className="sidebar-label">
                    MENU
                </Typography>

                <Box className="shop-menu-list">

                    {menuItems.map((item) => (

                        <Button
                            key={item.value}
                            className={
                                activePage === item.value
                                    ? 'shop-menu-item active'
                                    : 'shop-menu-item'
                            }
                            onClick={() => {

                                if (item.value === 'wishlist') {

                                    navigate('/wishlist');
                                    setMobileMenu(false);

                                } else if (item.value === 'cart') {

                                    navigate('/cart');
                                    setMobileMenu(false);

                                } else {

                                    changePage(item.value);

                                }

                            }}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </Button>

                    ))}

                </Box>

                <Box className="shop-sidebar-bottom">

                    <Box className="sidebar-user">

                        <Avatar>
                            {firstName.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box>
                            <Typography>
                                {currentUser.name || 'User'}
                            </Typography>

                            <Typography>
                                Customer Account
                            </Typography>
                        </Box>

                    </Box>

                    <Button
                        className="shop-logout"
                        onClick={handleLogout}
                    >
                        <FiLogOut />
                        Logout
                    </Button>

                </Box>

            </Box>


            <Box className="shop-main-content">


                <Box className="shop-topbar">

                    <Box>
                        <Typography className="shop-top-title">
                            MY ACCOUNT
                        </Typography>

                        <Typography className="shop-top-subtitle">
                            Manage your shopping experience
                        </Typography>
                    </Box>

                    <Box className="shop-top-user">

                        <Avatar>
                            {firstName.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box>
                            <Typography>
                                {currentUser.name || 'User'}
                            </Typography>

                            <Typography>
                                {currentUser.email}
                            </Typography>
                        </Box>

                    </Box>

                </Box>
                {activePage === 'dashboard' && (

                    <Box className="shop-page-content">

                        <Box className="shop-welcome-banner">

                            <Box>

                                <Typography className="welcome-small">
                                    YOUR PERSONAL SPACE
                                </Typography>

                                <Typography variant="h3">
                                    Hello, {firstName}!
                                </Typography>

                                <Typography className="welcome-description">
                                    Welcome to your ShopEase dashboard.
                                    Explore your orders and shopping activity.
                                </Typography>

                                <Button
                                    onClick={() => navigate('/shop')}
                                    className="welcome-button"
                                    endIcon={<FiArrowRight />}
                                >
                                    EXPLORE COLLECTION
                                </Button>

                            </Box>

                            <Box className="welcome-decoration">
                                <FiShoppingBag />
                                <Typography>STYLE</Typography>
                            </Box>

                        </Box>

                        <Typography className="section-heading">
                            YOUR SHOPPING OVERVIEW
                        </Typography>

                        <Grid container spacing={3}>

                            <Grid item xs={12} sm={4}>
                                <Paper className="dashboard-stat">

                                    <Box className="stat-icon pink">
                                        <FiPackage />
                                    </Box>

                                    <Typography className="stat-number">
                                        {myOrders.length}
                                    </Typography>

                                    <Typography className="stat-label">
                                        TOTAL ORDERS
                                    </Typography>

                                </Paper>
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <Paper className="dashboard-stat">

                                    <Box className="stat-icon black">
                                        <FiShoppingBag />
                                    </Box>

                                    <Typography className="stat-number">
                                        {cart.length}
                                    </Typography>

                                    <Typography className="stat-label">
                                        CART ITEMS
                                    </Typography>

                                </Paper>
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <Paper className="dashboard-stat">

                                    <Box className="stat-icon pink">
                                        <FiHeart />
                                    </Box>

                                    <Typography className="stat-number">
                                        {wishlist.length}
                                    </Typography>

                                    <Typography className="stat-label">
                                        WISHLIST ITEMS
                                    </Typography>

                                </Paper>
                            </Grid>

                        </Grid>

                        <Box className="recent-orders-heading">

                            <Typography className="section-heading">
                                RECENT ORDERS
                            </Typography>

                            <Button
                                onClick={() => changePage('orders')}
                            >
                                VIEW ALL
                            </Button>

                        </Box>

                        {myOrders.length === 0 ? (

                            <Paper className="empty-orders">

                                <FiPackage />

                                <Typography variant="h6">
                                    No orders yet
                                </Typography>

                                <Typography>
                                    Your recent purchases will appear here.
                                </Typography>

                                <Button
                                    onClick={() => navigate('/shop')}
                                >
                                    START SHOPPING
                                </Button>

                            </Paper>

                        ) : (

                            myOrders.slice(0, 3).map((order) => (

                                <Paper
                                    className="recent-order-card"
                                    key={order._id || order.orderId}
                                >

                                    <Box>
                                        <Typography fontWeight="bold">
                                            Order #{order.orderId || order._id}
                                        </Typography>

                                        <Typography color="text.secondary">
                                            {formatDate(order.orderDate)}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography fontWeight="bold">
                                            ₹{order.totalPrice}
                                        </Typography>

                                        <Typography className="order-status">
                                            {order.deliveryProgress || 'Order Received'}
                                        </Typography>
                                    </Box>

                                    <Button
                                        onClick={() => changePage('orders')}
                                    >
                                        VIEW ORDER
                                    </Button>

                                </Paper>

                            ))

                        )}

                    </Box>

                )}

                {activePage === 'profile' && (

                    <Box className="shop-page-content">

                        <Typography className="section-heading">
                            PERSONAL INFORMATION
                        </Typography>

                        <Paper className="profile-information-card">

                            <Avatar className="large-profile-avatar">
                                {firstName.charAt(0).toUpperCase()}
                            </Avatar>

                            <Typography variant="h5" fontWeight="bold">
                                {currentUser.name || 'User'}
                            </Typography>

                            <Typography color="text.secondary">
                                ShopEase Customer
                            </Typography>

                            <Divider sx={{ my: 3 }} />

                            <Grid container spacing={3}>

                                <Grid item xs={12} sm={6}>

                                    <Box className="profile-info-box">
                                        <FiUser />

                                        <Box>
                                            <Typography>FULL NAME</Typography>

                                            <Typography>
                                                {currentUser.name || 'Not available'}
                                            </Typography>
                                        </Box>
                                    </Box>

                                </Grid>

                                <Grid item xs={12} sm={6}>

                                    <Box className="profile-info-box">
                                        <FiMail />

                                        <Box>
                                            <Typography>EMAIL ADDRESS</Typography>

                                            <Typography>
                                                {currentUser.email}
                                            </Typography>
                                        </Box>
                                    </Box>

                                </Grid>

                            </Grid>

                        </Paper>

                    </Box>

                )}

                {activePage === 'orders' && (

                    <Box className="shop-page-content">

                        <Typography className="section-heading">
                            MY ORDERS
                        </Typography>

                        <Typography color="text.secondary" mb={3}>
                            View and track your shopping orders.
                        </Typography>

                        {myOrders.length === 0 ? (

                            <Paper className="empty-orders">

                                <FiPackage />

                                <Typography variant="h6">
                                    No orders found
                                </Typography>

                                <Typography>
                                    Start shopping to see your orders here.
                                </Typography>

                                <Button onClick={() => navigate('/shop')}>
                                    EXPLORE SHOP
                                </Button>

                            </Paper>

                        ) : (

                            myOrders.map((order) => {

                                const orderId = order.orderId || order._id;

                                const isExpanded = expandedOrderId === orderId;

                                return (

                                    <Paper
                                        className="full-order-card"
                                        key={order._id || order.orderId}
                                        sx={{
                                            mb: 3,
                                            p: 3,
                                            borderRadius: 3
                                        }}
                                    >

                                        {/* ORDER SUMMARY */}

                                        <Box className="full-order-top">

                                            <Box>

                                                <Typography fontWeight="bold">
                                                    ORDER #{orderId}
                                                </Typography>

                                                <Typography color="text.secondary">
                                                    {formatDate(order.orderDate)}
                                                </Typography>

                                            </Box>

                                            <Chip
                                                label={
                                                    order.deliveryProgress ||
                                                    'Order Received'
                                                }
                                                color={
                                                    order.deliveryProgress === 'Delivered'
                                                        ? 'success'
                                                        : order.deliveryProgress === 'Cancelled'
                                                            ? 'error'
                                                            : 'primary'
                                                }
                                            />

                                        </Box>

                                        <Divider sx={{ my: 2 }} />

                                        <Typography>
                                            Payment: {order.paymentStatus || 'Pending'}
                                        </Typography>

                                        <Typography fontWeight="bold" mt={1}>
                                            Total Amount: ₹
                                            {Number(order.totalPrice || 0).toLocaleString('en-IN')}
                                        </Typography>

                                        <Button
                                            variant="contained"
                                            startIcon={<FiTruck />}
                                            onClick={() => handleTrackOrder(orderId)}
                                            sx={{
                                                mt: 2,
                                                backgroundColor: '#111',
                                                '&:hover': {
                                                    backgroundColor: '#e91e63'
                                                }
                                            }}
                                        >
                                            {isExpanded
                                                ? 'Hide Tracking Details'
                                                : 'Track Order'}
                                        </Button>
                                        {isExpanded && (

                                            <Box className="tracking-details">

                                                <Divider sx={{ my: 3 }} />

                                                {trackingLoading ? (

                                                    <Box textAlign="center" py={4}>

                                                        <CircularProgress color="secondary" />

                                                        <Typography mt={2}>
                                                            Loading your order details...
                                                        </Typography>

                                                    </Box>

                                                ) : trackingError ? (

                                                    <Alert severity="error">
                                                        {trackingError}
                                                    </Alert>

                                                ) : trackingOrder && (

                                                    <Box>


                                                        <Box className="tracking-heading">
                                                            <FiPackage />
                                                            <Typography variant="h6">
                                                                Order Details
                                                            </Typography>
                                                        </Box>

                                                        <Grid container spacing={2} className="tracking-info-grid">

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    ORDER ID
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.orderId || 'N/A'}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    ORDER DATE
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {formatDate(trackingOrder.orderDate)}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    ORDER STATUS
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.deliveryProgress || 'Order Received'}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    PAYMENT STATUS
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.paymentStatus || 'Pending'}
                                                                </Typography>
                                                            </Grid>

                                                        </Grid>

                                                        <Divider sx={{ my: 3 }} />

                                                        <Box className="tracking-heading">
                                                            <FiTruck />
                                                            <Typography variant="h6">
                                                                Track Your Delivery
                                                            </Typography>
                                                        </Box>

                                                        {trackingOrder.deliveryProgress === 'Cancelled' ? (

                                                            <Alert severity="error">
                                                                This order has been cancelled.
                                                            </Alert>

                                                        ) : (

                                                            <Box className="delivery-timeline">

                                                                {steps.map((step, index) => {

                                                                    const activeStep = getActiveStep(
                                                                        trackingOrder.deliveryProgress
                                                                    );

                                                                    const completed = index <= activeStep;

                                                                    return (

                                                                        <Box
                                                                            className="delivery-timeline-item"
                                                                            key={step}
                                                                        >

                                                                            <Box className="timeline-indicator">

                                                                                <Box className={
                                                                                    completed
                                                                                        ? 'timeline-dot completed'
                                                                                        : 'timeline-dot'
                                                                                }>
                                                                                    {completed ? '✓' : index + 1}
                                                                                </Box>

                                                                                {index !== steps.length - 1 && (
                                                                                    <Box className={
                                                                                        index < activeStep
                                                                                            ? 'timeline-line completed'
                                                                                            : 'timeline-line'
                                                                                    } />
                                                                                )}

                                                                            </Box>

                                                                            <Box className="timeline-content">

                                                                                <Typography
                                                                                    className={
                                                                                        completed
                                                                                            ? 'timeline-title completed'
                                                                                            : 'timeline-title'
                                                                                    }
                                                                                >
                                                                                    {step}
                                                                                </Typography>

                                                                                <Typography className="timeline-description">
                                                                                    {index === 0 && 'Your order has been successfully placed.'}
                                                                                    {index === 1 && 'Your order is being prepared.'}
                                                                                    {index === 2 && 'Your order has been shipped.'}
                                                                                    {index === 3 && 'Your order is on its way to you.'}
                                                                                    {index === 4 && 'Your order has been delivered successfully.'}
                                                                                </Typography>

                                                                                {index === activeStep && (
                                                                                    <Chip
                                                                                        label="CURRENT STATUS"
                                                                                        size="small"
                                                                                        className="current-status-chip"
                                                                                    />
                                                                                )}

                                                                            </Box>

                                                                        </Box>

                                                                    );

                                                                })}

                                                            </Box>

                                                        )}

                                                        <Divider sx={{ my: 3 }} />

                                                       

                                                        <Box className="tracking-heading">
                                                            <FiUser />
                                                            <Typography variant="h6">
                                                                Delivery Information
                                                            </Typography>
                                                        </Box>

                                                        <Grid container spacing={2} className="tracking-info-grid">

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    CUSTOMER NAME
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.customerName || 'N/A'}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    EMAIL
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.email || 'N/A'}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    PHONE
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.phone || 'N/A'}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                <Typography className="detail-label">
                                                                    PINCODE
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {trackingOrder.pincode || 'N/A'}
                                                                </Typography>
                                                            </Grid>

                                                            <Grid item xs={12}>
                                                                <Typography className="detail-label">
                                                                    DELIVERY ADDRESS
                                                                </Typography>
                                                                <Typography className="detail-value">
                                                                    {[
                                                                        trackingOrder.address,
                                                                        trackingOrder.city,
                                                                        trackingOrder.state,
                                                                        trackingOrder.pincode
                                                                    ].filter(Boolean).join(', ') || 'N/A'}
                                                                </Typography>
                                                            </Grid>

                                                        </Grid>

                                                        <Divider sx={{ my: 3 }} />

                                                    

                                                        <Box className="tracking-heading">
                                                            <FiShoppingBag />
                                                            <Typography variant="h6">
                                                                Ordered Products
                                                            </Typography>
                                                        </Box>

                                                        {trackingOrder.items?.length > 0 ? (

                                                            trackingOrder.items.map((item, index) => (

                                                                <Box
                                                                    key={item._id || index}
                                                                    className="tracking-product-card"
                                                                >

                                                                    <Box
                                                                        component="img"
                                                                        src={
                                                                            item.image ||
                                                                            'https://placehold.co/100x100?text=Product'
                                                                        }
                                                                        alt={item.productName || 'Product'}
                                                                    />

                                                                    <Box className="tracking-product-info">

                                                                        <Typography className="tracking-product-name">
                                                                            {item.productName || item.name || 'Product'}
                                                                        </Typography>

                                                                        <Typography>
                                                                            Category: {item.category || 'N/A'}
                                                                        </Typography>

                                                                        <Typography>
                                                                            Quantity: {item.quantity || 1}
                                                                        </Typography>

                                                                        <Typography className="tracking-product-price">
                                                                            ₹{Number(item.price || 0).toLocaleString('en-IN')}
                                                                        </Typography>

                                                                    </Box>

                                                                </Box>

                                                            ))

                                                        ) : (

                                                            <Alert severity="info">
                                                                No product information available.
                                                            </Alert>

                                                        )}

                                                        <Divider sx={{ my: 3 }} />

                                                        {/* PAYMENT DETAILS */}

                                                        <Box className="tracking-heading">
                                                            <FiPackage />
                                                            <Typography variant="h6">
                                                                Payment Information
                                                            </Typography>
                                                        </Box>

                                                        <Box className="payment-detail-row">
                                                            <Typography>
                                                                Payment Method
                                                            </Typography>

                                                            <Typography fontWeight="bold">
                                                                {trackingOrder.paymentMethod || 'Cash on Delivery'}
                                                            </Typography>
                                                        </Box>

                                                        <Box className="payment-detail-row">
                                                            <Typography>
                                                                Payment Status
                                                            </Typography>

                                                            <Chip
                                                                size="small"
                                                                label={trackingOrder.paymentStatus || 'Pending'}
                                                                color={
                                                                    trackingOrder.paymentStatus === 'Paid'
                                                                        ? 'success'
                                                                        : 'warning'
                                                                }
                                                            />
                                                        </Box>

                                                        <Divider sx={{ my: 2 }} />

                                                        <Box className="tracking-total-row">

                                                            <Typography>
                                                                Total Amount
                                                            </Typography>

                                                            <Typography>
                                                                ₹{Number(
                                                                    trackingOrder.totalPrice || 0
                                                                ).toLocaleString('en-IN')}
                                                            </Typography>

                                                        </Box>

                                                    </Box>

                                                )}

                                            </Box>

                                        )}

                                    </Paper>

                                );

                            })

                        )}

                    </Box>

                )}

            </Box>

        </Box>

    );

}

export default Login;
