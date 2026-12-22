
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

import {
    Container,
    Typography,
    TextField,
    Button,
    Card,
    CardContent,
    Box,
    Stepper,
    Step,
    StepLabel,
    Chip,
    Alert,
    Divider,
    CircularProgress,
    Grid
} from '@mui/material';

import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import './OrderTracking.css';

const API = 'http://localhost:5000';

const steps = [
    'Order Received',
    'Processing',
    'Dispatched',
    'Out for Delivery',
    'Delivered'
];

function OrderTracking() {

    const [searchParams] = useSearchParams();

    const [searchId, setSearchId] = useState('');
    const [order, setOrder] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

 
    const trackOrder = useCallback(async (id) => {

        const orderId = String(id || '').trim();

        if (!orderId) {
            setError('Please enter your Order ID');
            setOrder(null);
            return;
        }

        try {

            setLoading(true);
            setError('');
            setOrder(null);

            console.log('Searching Order:', orderId);

            const response = await axios.get(
                `${API}/orders/${encodeURIComponent(orderId)}`
            );

            console.log('Backend Response:', response.data);

            let orderData = null;

            if (response.data.success === true) {
                orderData = response.data.order;
            } else if (response.data.order) {
                orderData = response.data.order;
            } else if (response.data.orderId || response.data._id) {
                orderData = response.data;
            }

            if (orderData) {

                setOrder(orderData);
                setSearchId(orderData.orderId || orderId);
                setError('');

                console.log('Order Details Loaded:', orderData);

            } else {

                setOrder(null);

                setError(
                    response.data.message ||
                    'Order not found. Please check your Order ID.'
                );

            }

        } catch (err) {

            console.log('Tracking Error:', err);

            setOrder(null);

            setError(
                err.response?.data?.message ||
                'Unable to connect to server. Please try again.'
            );

        } finally {

            setLoading(false);

        }

    }, []);

  

    useEffect(() => {

        const orderId = searchParams.get('orderId');

        if (orderId) {
            setSearchId(orderId);
            trackOrder(orderId);
        }

    }, [searchParams, trackOrder]);

  
    const activeStep = steps.indexOf(
        order?.deliveryProgress || 'Order Received'
    );



    const formatDate = (date) => {

        if (!date) {
            return 'N/A';
        }

        return new Date(date).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

    };

  

    const handleSearch = () => {
        trackOrder(searchId);
    };

    return (

        <Container maxWidth="md" sx={{ py: 5 }}>

         

            <Box textAlign="center" mb={4}>

                <LocalShippingIcon
                    color="primary"
                    sx={{ fontSize: 60 }}
                />

                <Typography
                    variant="h4"
                    fontWeight="bold"
                    mt={1}
                >
                    Track Your Order
                </Typography>

                <Typography color="text.secondary" mt={1}>
                    Check your order details and delivery status.
                </Typography>

            </Box>

          

            <Card sx={{ p: 3, mb: 4, borderRadius: 3 }}>

                <Box
                    display="flex"
                    gap={2}
                    flexWrap="wrap"
                    alignItems="center"
                >

                    <TextField
                        fullWidth
                        label="Enter Order ID"
                        placeholder="Example: ORD123456"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                        sx={{ flex: 1, minWidth: 200 }}
                    />

                    <Button
                        variant="contained"
                        onClick={handleSearch}
                        disabled={loading}
                        startIcon={
                            loading
                                ? <CircularProgress
                                    size={18}
                                    color="inherit"
                                />
                                : <SearchIcon />
                        }
                        sx={{
                            height: 56,
                            px: 4
                        }}
                    >
                        {loading ? 'Searching...' : 'Track Order'}
                    </Button>

                </Box>

                {error && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {error}
                    </Alert>
                )}

            </Card>

          
            {loading && (
                <Box textAlign="center" py={4}>
                    <CircularProgress />
                    <Typography mt={2} color="text.secondary">
                        Loading your order details...
                    </Typography>
                </Box>
            )}

        
            {order && !loading && (

                <Card
                    sx={{
                        borderRadius: 3,
                        boxShadow: 3,
                        overflow: 'hidden'
                    }}
                >

                    <CardContent sx={{ p: 3 }}>

                        <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            flexWrap="wrap"
                            gap={2}
                        >

                            <Box>

                                <Typography
                                    variant="h5"
                                    fontWeight="bold"
                                >
                                    Order Details
                                </Typography>

                                <Typography color="text.secondary" mt={1}>
                                    Order ID: {order.orderId || order._id}
                                </Typography>

                                <Typography color="text.secondary">
                                    Order Date: {formatDate(order.orderDate)}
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

                        <Divider sx={{ my: 3 }} />


                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            mb={3}
                        >
                            Delivery Progress
                        </Typography>

                        {order.deliveryProgress === 'Cancelled' ? (

                            <Alert severity="error">
                                Your order has been cancelled.
                            </Alert>

                        ) : (

                            <Stepper
                                activeStep={activeStep === -1 ? 0 : activeStep}
                                alternativeLabel
                            >

                                {steps.map((step, index) => (

                                    <Step
                                        key={step}
                                        completed={
                                            activeStep >= 0 &&
                                            index <= activeStep
                                        }
                                    >

                                        <StepLabel>
                                            {step}
                                        </StepLabel>

                                    </Step>

                                ))}

                            </Stepper>

                        )}

                        <Divider sx={{ my: 3 }} />

                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            mb={2}
                        >
                            Delivery Information
                        </Typography>

                        <Grid container spacing={2}>

                            <Grid item xs={12} sm={6}>
                                <Typography>
                                    <b>Customer Name:</b>
                                </Typography>
                                <Typography color="text.secondary">
                                    {order.customerName || 'N/A'}
                                </Typography>
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Typography>
                                    <b>Email:</b>
                                </Typography>
                                <Typography color="text.secondary">
                                    {order.email || 'N/A'}
                                </Typography>
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Typography>
                                    <b>Phone:</b>
                                </Typography>
                                <Typography color="text.secondary">
                                    {order.phone || 'N/A'}
                                </Typography>
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Typography>
                                    <b>Pincode:</b>
                                </Typography>
                                <Typography color="text.secondary">
                                    {order.pincode || 'N/A'}
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <Typography>
                                    <b>Delivery Address:</b>
                                </Typography>
                                <Typography color="text.secondary">
                                    {[
                                        order.address,
                                        order.city,
                                        order.state,
                                        order.pincode
                                    ].filter(Boolean).join(', ') || 'N/A'}
                                </Typography>
                            </Grid>

                        </Grid>

                        <Divider sx={{ my: 3 }} />
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            mb={2}
                        >
                            Ordered Products
                        </Typography>

                        {Array.isArray(order.items) &&
                        order.items.length > 0 ? (

                            order.items.map((item, index) => (

                                <Box
                                    key={item._id || index}
                                    display="flex"
                                    alignItems="center"
                                    gap={2}
                                    mb={2}
                                    p={2}
                                    sx={{
                                        border: '1px solid #eeeeee',
                                        borderRadius: 2
                                    }}
                                >

                                    <Box
                                        component="img"
                                        src={
                                            item.image ||
                                            'https://placehold.co/100x100?text=Product'
                                        }
                                        alt={
                                            item.productName ||
                                            item.name ||
                                            'Product'
                                        }
                                        sx={{
                                            width: 85,
                                            height: 85,
                                            objectFit: 'cover',
                                            borderRadius: 2
                                        }}
                                    />

                                    <Box flex={1}>

                                        <Typography fontWeight="bold">
                                            {item.productName ||
                                            item.name ||
                                            'Product'}
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                            variant="body2"
                                        >
                                            Category: {item.category || 'N/A'}
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                            variant="body2"
                                        >
                                            Quantity: {item.quantity || 1}
                                        </Typography>

                                        <Typography
                                            color="primary"
                                            fontWeight="bold"
                                        >
                                            ₹
                                            {Number(
                                                item.price || 0
                                            ).toLocaleString('en-IN')}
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

                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            mb={2}
                        >
                            Payment Information
                        </Typography>

                        <Box
                            display="flex"
                            justifyContent="space-between"
                            mb={2}
                        >

                            <Typography>
                                Payment Method
                            </Typography>

                            <Typography fontWeight="bold">
                                {order.paymentMethod || 'Cash on Delivery'}
                            </Typography>

                        </Box>

                        <Box
                            display="flex"
                            justifyContent="space-between"
                            mb={2}
                        >

                            <Typography>
                                Payment Status
                            </Typography>

                            <Chip
                                label={order.paymentStatus || 'Pending'}
                                color={
                                    order.paymentStatus === 'Paid'
                                        ? 'success'
                                        : 'warning'
                                }
                                size="small"
                            />

                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                        >

                            <Typography variant="h6" fontWeight="bold">
                                Total Amount
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight="bold"
                                color="primary"
                            >
                                ₹
                                {Number(
                                    order.totalPrice || 0
                                ).toLocaleString('en-IN')}
                            </Typography>

                        </Box>

                        <Alert
                            severity="success"
                            icon={<CheckCircleIcon />}
                            sx={{ mt: 3 }}
                        >
                            Your order details have been loaded successfully.
                        </Alert>

                    </CardContent>

                </Card>

            )}

        </Container>

    );

}

export default OrderTracking;
