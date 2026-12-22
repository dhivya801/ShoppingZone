
import React, { useState } from 'react';
import axios from 'axios';

import {
    Container,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    Grid,
    Box,
    TextField,
    RadioGroup,
    FormControlLabel,
    Radio,
    Divider,
    Alert
} from '@mui/material';

import { useLocation, useNavigate } from 'react-router-dom';
const API = 'http://localhost:5000';
const Cart = ({
    cart = [],
    removeFromCart,
    onOrderPlaced,
    user,
    clearCart
}) => {
const navigate = useNavigate();
    const location = useLocation();

    const [showCheckout, setShowCheckout] = useState(
        location.state?.checkout || false
    );

    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [placedOrderId, setPlacedOrderId] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

    const [customer, setCustomer] = useState({
        customerName: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });

    const total = cart.reduce((sum, item) => {
        return sum +
            Number(item.discountedPrice || item.price || 0) *
            Number(item.quantity || 1);
    }, 0);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCustomer((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    const placeOrder = async () => {

        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        if (
            !customer.customerName.trim() ||
            !customer.email.trim() ||
            !customer.phone.trim() ||
            !customer.address.trim() ||
            !customer.city.trim() ||
            !customer.state.trim() ||
            !customer.pincode.trim()
        ) {
            alert('Please fill all delivery details');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
            alert('Please enter a valid email address');
            return;
        }

        if (!/^[0-9]{10}$/.test(customer.phone)) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }

        if (!/^[0-9]{6}$/.test(customer.pincode)) {
            alert('Please enter a valid 6-digit pincode');
            return;
        }

        try {
            setLoading(true);
            const orderItems = cart.map((item) => ({
                productId: item._id || item.id || '',
                productName: item.name,
                category: item.category || '',
                image: item.image || '',
                price: String(item.discountedPrice || item.price || 0),
                quantity: Number(item.quantity || 1)
            }));

            const orderData = {...customer,
                email: user?.email || customer.email,
                customerName: user?.name || customer.customerName, items: orderItems,
totalPrice: total,

                paymentMethod,

                paymentStatus: 'Pending',

                deliveryProgress: 'Order Received'
            };

            const response = await axios.post(
                `${API}/orders`,
                orderData
            );

            if (response.data.success) {

                const newOrder = response.data.order;

                const orderId = newOrder.orderId;

                setPlacedOrderId(orderId);
                setOrderSuccess(true);
                setShowCheckout(false);

             
                if (onOrderPlaced) {
                    onOrderPlaced(newOrder);
                }

                if (clearCart) {
                    clearCart();
                }

            } else {

                alert(
                    response.data.message || 'Unable to place order'
                );

            }

        } catch (error) {

            console.log('Order Error:', error);

            alert(
                error.response?.data?.message ||
                'Unable to place order. Please check your backend connection.'
            );

        } finally {

            setLoading(false);

        }
    };

    if (orderSuccess) {

        return (
            <Container maxWidth="sm" sx={{ py: 7 }}>

                <Card sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>

                    <Typography
                        variant="h3"
                        color="success.main"
                        mb={2}
                    >
                        ✓
                    </Typography>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        color="success.main"
                    >
                        Order Placed!
                    </Typography>

                    <Typography mt={2}>
                        Your order has been successfully placed.
                    </Typography>

                    <Typography mt={3} fontWeight="bold">
                        Your Order ID
                    </Typography>

                    <Typography
                        variant="h6"
                        color="primary"
                        fontWeight="bold"
                        sx={{ wordBreak: 'break-word' }}
                    >
                        {placedOrderId}
                    </Typography>

                    <Alert severity="success" sx={{ mt: 3 }}>
                        Your order is now available in My Profile.
                    </Alert>

                    <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                        onClick={() =>
                            navigate('/track-order', {
                                state: { orderId: placedOrderId }
                            })
                        }
                    >
                        Track My Order
                    </Button>

                    <Button
                        fullWidth
                        sx={{ mt: 1 }}
                        onClick={() => navigate('/profile')}
                    >
                        View My Orders
                    </Button>

                    <Button
                        fullWidth
                        sx={{ mt: 1 }}
                        onClick={() => navigate('/shop')}
                    >
                        Continue Shopping
                    </Button>

                </Card>

            </Container>
        );
    }

    return (

        <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>

            <Typography variant="h4" fontWeight="bold" mb={3}>
                My Shopping Bag
            </Typography>

            {cart.length === 0 ? (

                <Box textAlign="center" py={6}>

                    <Typography variant="h6">
                        Your shopping bag is empty.
                    </Typography>

                    <Button
                        variant="contained"
                        sx={{ mt: 2 }}
                        onClick={() => navigate('/shop')}
                    >
                        Continue Shopping
                    </Button>

                </Box>

            ) : (

                <Grid container spacing={3}>

                    <Grid item xs={12} md={7}>

                        {cart.map((item) => (

                            <Card
                                key={item._id || item.id}
                                sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    p: 2,
                                    mb: 2
                                }}
                            >

                                <CardMedia
                                    component="img"
                                    image={
                                        item.image ||
                                        'https://placehold.co/400x400?text=Product'
                                    }
                                    alt={item.name}
                                    sx={{
                                        width: 140,
                                        height: 140,
                                        objectFit: 'cover',
                                        borderRadius: 2
                                    }}
                                />

                                <CardContent sx={{ flex: 1 }}>

                                    <Typography fontWeight="bold">
                                        {item.name}
                                    </Typography>

                                    <Typography color="text.secondary">
                                        {item.category}
                                    </Typography>

                                    <Typography color="primary" fontWeight="bold">
                                        ₹{item.discountedPrice || item.price}
                                    </Typography>

                                    <Typography>
                                        Quantity: {item.quantity || 1}
                                    </Typography>

                                    <Typography fontWeight="bold">
                                        Subtotal: ₹
                                        {Number(
                                            item.discountedPrice || item.price || 0
                                        ) * Number(item.quantity || 1)}
                                    </Typography>

                                    <Button
                                        color="error"
                                        onClick={() =>
                                            removeFromCart(item._id || item.id)
                                        }
                                    >
                                        Remove
                                    </Button>

                                </CardContent>

                            </Card>

                        ))}

                    </Grid>

                    <Grid item xs={12} md={5}>

                        <Card sx={{ p: 3 }}>

                            <Typography variant="h5" fontWeight="bold">
                                Order Summary
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Box
                                display="flex"
                                justifyContent="space-between"
                                mb={2}
                            >
                                <Typography>Items</Typography>

                                <Typography>
                                    {cart.reduce(
                                        (sum, item) =>
                                            sum + Number(item.quantity || 1),
                                        0
                                    )}
                                </Typography>
                            </Box>

                            <Box
                                display="flex"
                                justifyContent="space-between"
                                mb={2}
                            >
                                <Typography>Delivery</Typography>

                                <Typography color="success.main">
                                    FREE
                                </Typography>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box
                                display="flex"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6" fontWeight="bold">
                                    Total
                                </Typography>

                                <Typography
                                    variant="h6"
                                    color="primary"
                                    fontWeight="bold"
                                >
                                    ₹{total.toLocaleString('en-IN')}
                                </Typography>
                            </Box>

                            {!showCheckout ? (

                                <Button
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    sx={{ mt: 3 }}
                                    onClick={() => setShowCheckout(true)}
                                >
                                    Proceed to Checkout
                                </Button>

                            ) : (

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    sx={{ mt: 2 }}
                                    onClick={() => setShowCheckout(false)}
                                >
                                    Back to Cart
                                </Button>

                            )}

                        </Card>

                    </Grid>

                </Grid>

            )}


            {showCheckout && cart.length > 0 && (

                <Card sx={{ p: 3, mt: 4 }}>

                    <Typography variant="h5" fontWeight="bold" mb={3}>
                        Delivery Details
                    </Typography>

                    <Grid container spacing={2}>

                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Customer Name"
                                name="customerName"
                                value={customer.customerName}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Email Address"
                                name="email"
                                type="email"
                                value={customer.email}
                                onChange={handleChange}
                                disabled={!!user?.email}
                            />
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Phone Number"
                                name="phone"
                                value={customer.phone}
                                onChange={handleChange}
                                inputProps={{ maxLength: 10 }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Full Delivery Address"
                                name="address"
                                multiline
                                rows={2}
                                value={customer.address}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="City"
                                name="city"
                                value={customer.city}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="State"
                                name="state"
                                value={customer.state}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="Pincode"
                                name="pincode"
                                value={customer.pincode}
                                onChange={handleChange}
                                inputProps={{ maxLength: 6 }}
                            />
                        </Grid>

                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h5" fontWeight="bold" mb={2}>
                        Payment Method
                    </Typography>

                    <RadioGroup
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    >

                        <FormControlLabel
                            value="Cash on Delivery"
                            control={<Radio />}
                            label="Cash on Delivery"
                        />

                        <FormControlLabel
                            value="Online Payment (Demo)"
                            control={<Radio />}
                            label="Online Payment (Demo)"
                        />

                    </RadioGroup>

                    {paymentMethod === 'Online Payment (Demo)' && (
                        <Alert severity="warning" sx={{ mt: 1 }}>
                            Demo option only. No real payment will be collected.
                        </Alert>
                    )}

                    <Divider sx={{ my: 3 }} />

                    <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap="wrap"
                        gap={2}
                    >

                        <Typography variant="h5" fontWeight="bold">
                            Payable: ₹{total.toLocaleString('en-IN')}
                        </Typography>

                        <Button
                            variant="contained"
                            size="large"
                            disabled={loading}
                            onClick={placeOrder}
                        >
                            {loading ? 'Placing Order...' : 'Place Order'}
                        </Button>

                    </Box>

                </Card>

            )}

        </Container>
    );
};

export default Cart;
