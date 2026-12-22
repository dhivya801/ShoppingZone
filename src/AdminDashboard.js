
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
    Container,Typography,Box,Paper,Card,CardContent,Button,Tabs,Tab,Chip,TextField,Dialog,DialogTitle,DialogContent,DialogActions,MenuItem,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,IconButton,Grid,Divider,Avatar,
    Stack
} from '@mui/material';

import {
    Dashboard,
    Inventory2,
    ShoppingBag,
    Edit,
    Delete,
    Refresh,
    LocalShipping,
    Close
} from '@mui/icons-material';
import './AdminDashboard.css';
const API = 'http://localhost:5000/';
const deliveryStatuses = [
    'Order Received',
    'Processing',
    'Dispatched',
    'Out for Delivery',
    'Delivered',
    'Cancelled'
];
const paymentStatuses = [
    'Pending',
    'Paid',
    'Failed',
    'Refunded'
];
function AdminDashboard({ products = [], onProductsChanged }) {
const [tab, setTab] = useState(0);
    const [orders, setOrders] = useState([]);
    const [editOpen, setEditOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loadingOrders, setLoadingOrders] = useState(false);
    const [savingProduct, setSavingProduct] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        discountedPrice: '',
        offerPercentage: '',
        ratings: '',
        ratingsUsers: '',
        image: '',
        description: '',
        stock: ''
    });
const getOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
            const res = await axios.get(`${API}/orders`);
            setOrders(Array.isArray(res.data) ? res.data : []);
        } catch (error) {
            console.log('Orders loading error:', error);
        } finally {
            setLoadingOrders(false);
        }

    }, []);
    useEffect(() => {
        if (onProductsChanged) {
            onProductsChanged();
        }

        getOrders();
    }, [onProductsChanged, getOrders]);
const openEditDialog = (product) => {
    setSelectedProduct(product);
    setFormData({
            name: product.name || '',
            category: product.category || '',
            price: product.price || '',
            discountedPrice: product.discountedPrice || '',
            offerPercentage: product.offerPercentage || '',
            ratings: product.ratings || '',
            ratingsUsers: product.ratingsUsers || '',
            image: product.image || '',
            description: product.description || '',
            stock: product.stock || ''
        });
setEditOpen(true);

    };
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));

    };
    const updateProduct = async () => {
        if (!formData.name.trim() || !formData.category.trim() || !formData.price.trim()) {
            alert('Please enter product name, category and price');
            return;
        }
        if (!selectedProduct || !selectedProduct._id) {
            alert('Product ID not found');
            return;
        }

        setSavingProduct(true);
        try {
            const res = await axios.put(
                `${API}/add/${selectedProduct._id}`,
                formData
            );
            if (res.data.success && res.data.product) {
                if (onProductsChanged) {
                    await onProductsChanged();
                }setEditOpen(false);
                setSelectedProduct(null);

                alert('Product updated and saved permanently');
            } else {

                alert(res.data.message || 'Product update failed');

            }} catch (error) {

            console.log('Product update error:', error);
            alert('Unable to update product. Check MongoDB connection.');

        } finally {

            setSavingProduct(false);

        }

    };
    const deleteProduct = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this product?'
        );
        if (!confirmDelete) return;
        try {

            const res = await axios.delete(`${API}/add/${id}`);
            if (res.data.success) {
                if (onProductsChanged) {
                    await onProductsChanged();
                }
                alert('Product deleted successfully');

            } else {

                alert(res.data.message || 'Unable to delete product');

            }

        } catch (error) {

            console.log('Product delete error:', error);
            alert('Unable to delete product');
        }

    };
    const updateDeliveryStatus = async (orderId, progress) => {
        try {
             const res = await axios.put(
                `${API}/orders/${orderId}/progress`,
                {
                    deliveryProgress: progress
                }
            );
            if (res.data.success) {
                await getOrders();
            } else {
                alert(res.data.message || 'Unable to update delivery status');
            }

        } catch (error) {
            console.log('Delivery update error:', error);
            alert('Unable to update delivery status');

        }

    };
    const updatePaymentStatus = async (orderId, paymentStatus) => {
        try {
            const res = await axios.put(
                `${API}/orders/${orderId}/payment`,
                {
                    paymentStatus
                }
            );

            if (res.data.success) {
                await getOrders();
            } else {
                alert(res.data.message || 'Unable to update payment status');
            }

        } catch (error) {

            console.log('Payment update error:', error);
            alert('Unable to update payment status');

        }

    };

    const totalProducts = products.length;
    const totalOrders = orders.length;
const totalRevenue = orders.reduce((total, order) => {
        return total + Number(order.totalPrice || 0);
    }, 0);

    const deliveredOrders = orders.filter(
        order => order.deliveryProgress === 'Delivered'
    ).length;

    const getStatusColor = (status) => {
        if (status === 'Delivered' || status === 'Paid') return 'success';
        if (status === 'Cancelled' || status === 'Failed') return 'error';
        if (status === 'Dispatched' || status === 'Out for Delivery') return 'info';
        if (status === 'Processing') return 'warning';

        return 'default';

    };

    return (
        <Box className="admin-page">
            <Container maxWidth="xl">
                <Box className="admin-heading">
                    <Box>
                        <Typography variant="h4" className="admin-title">
                            Admin Dashboard
                        </Typography>

                        <Typography className="admin-subtitle">
                            Manage your store, products and customer orders
                        </Typography>
                        </Box>
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={() => {
                            if (onProductsChanged) {
                                onProductsChanged();
                            }
                            getOrders();
                        }}
                        className="admin-refresh"
                    >
                        Refresh
                    </Button>

                </Box><Paper className="admin-main-card" elevation={0}>
                    <Box className="admin-tabs-header">
                        <Tabs
                            value={tab}
                            onChange={(e, value) => setTab(value)}
                            className="admin-tabs"
                        >

                            <Tab
                                icon={<Dashboard />}
                                iconPosition="start"
                                label="Overview"
                            />

                            <Tab
                                icon={<Inventory2 />}
                                iconPosition="start"
                                label="Products"
                            />

                            <Tab
                                icon={<ShoppingBag />}
                                iconPosition="start"
                                label="Customer Orders"
                            />

                        </Tabs>

                    </Box>
                    {tab === 0 && (
                        <Box className="admin-content">
                            <Typography variant="h6" className="section-title">
                                Store Overview
                            </Typography>

                            <Typography className="section-description">
                                Your store activity at a glance
                            </Typography>
                            <Grid container spacing={3} sx={{ mt: 1 }}>
                                <Grid item xs={12} md={6}>
                                    <Card className="overview-card">
                                        <CardContent>

                                            <Box className="overview-icon purple">
                                                <Inventory2 />
                                            </Box>

                                            <Typography className="overview-heading">
                                                Product Management
                                            </Typography>

                                            <Typography className="overview-text">
                                                You currently have {totalProducts} products in your store.
                                                Edit product details or remove products that are no longer available.
                                            </Typography>

                                            <Button
                                                variant="contained"
                                                onClick={() => setTab(1)}
                                                className="admin-primary-button"
                                            >
                                                Manage Products
                                            </Button>

                                        </CardContent>

                                    </Card>

                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Card className="overview-card">
                                        <CardContent>
                                            <Box className="overview-icon orange">
                                                <LocalShipping />
                                            </Box>

                                            <Typography className="overview-heading">
                                                Order Management
                                            </Typography>

                                            <Typography className="overview-text">
                                                You have received {totalOrders} orders.
                                                Update payment and delivery progress for customers.
                                            </Typography>

                                            <Button
                                                variant="contained"
                                                onClick={() => setTab(2)}
                                                className="admin-primary-button"
                                            >
                                                Manage Orders
                                            </Button>

                                        </CardContent>

                                    </Card>

                                </Grid>

                            </Grid>
                            <Box className="recent-heading">
                                <Typography variant="h6" className="section-title">
                                    Recent Orders
                                </Typography>

                                <Button onClick={() => setTab(2)}>
                                    View All
                                </Button>

                            </Box>
                            {orders.length === 0 ? (
                                <Box className="admin-empty">
                                    <ShoppingBag />
                                    <Typography>No orders received yet</Typography>
                                </Box>

                            ) : (
                            <TableContainer className="admin-table-container">
                                <Table>
                                    <TableHead><TableRow>
                                                <TableCell>Order ID</TableCell>
                                                <TableCell>Customer</TableCell>
                                                <TableCell>Date</TableCell>
                                                <TableCell>Amount</TableCell>
                                                <TableCell>Delivery Status</TableCell>
                                            </TableRow>

                                        </TableHead>

                                        <TableBody>
                                            {orders.slice(0, 5).map((order) => (
                                                <TableRow key={order._id}>

                                                    <TableCell>
                                                        <Typography className="order-id">
                                                            {order.orderId}
                                                        </Typography>
                                                    </TableCell>

                                                    <TableCell>
                                                        {order.customerName}
                                                    </TableCell>

                                                    <TableCell>
                                                        {order.orderDate
                                                            ? new Date(order.orderDate).toLocaleDateString()
                                                            : '-'}
                                                    </TableCell>

                                                    <TableCell>
                                                        ₹{Number(order.totalPrice || 0).toLocaleString('en-IN')}
                                                    </TableCell>

                                                    <TableCell>
                                                        <Chip
                                                            size="small"
                                                            label={order.deliveryProgress || 'Order Received'}
                                                            color={getStatusColor(order.deliveryProgress)}
                                                        />
                                                    </TableCell>

                                                </TableRow>

                                            ))}

                                        </TableBody>

                                    </Table>

                                </TableContainer>

                            )}

                        </Box>

                    )}

                    {tab === 1 && (
                        <Box className="admin-content">
                            <Box className="section-header">
                                <Box>
                                    <Typography variant="h6" className="section-title">
                                        Product Management
                                    </Typography>

                                    <Typography className="section-description">
                                        View, edit and delete your store products
                                    </Typography>

                                </Box><Chip
                                    label={`${totalProducts} Products`}
                                    color="primary"
                                    variant="outlined"
                                />

                            </Box>
                            {products.length === 0 ? (
                                <Box className="admin-empty">
                                    <Inventory2 />
                                    <Typography>No products available</Typography>
                                </Box>

                            ) : (
                            <TableContainer className="admin-table-container">
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                                <TableCell>Product</TableCell>
                                                <TableCell>Category</TableCell>
                                                <TableCell>Price</TableCell>
                                                <TableCell>Stock</TableCell>
                                                <TableCell align="center">Actions</TableCell>
                                            </TableRow>

                                        </TableHead>

                                        <TableBody>
                                            {products.map((product) => (
                                                <TableRow key={product._id || product.id}>
                                                    <TableCell>
                                                        <Stack
                                                            direction="row"
                                                            spacing={2}
                                                            alignItems="center"
                                                        >
                                                            <Avatar
                                                                variant="rounded"
                                                                src={product.image}
                                                                className="product-avatar"
                                                            >
                                                                {product.name?.charAt(0)}
                                                            </Avatar>

                                                            <Box>

                                                                <Typography className="product-name">
                                                                    {product.name}
                                                                </Typography>

                                                                <Typography className="product-small">
                                                                    {product.description || 'Fashion product'}
                                                                </Typography>

                                                            </Box>

                                                        </Stack>

                                                    </TableCell>

                                                    <TableCell>
                                                        <Chip
                                                            label={product.category || 'General'}
                                                            size="small"
                                                            variant="outlined"
                                                        />
                                                    </TableCell>

                                                    <TableCell>
                                                        <Typography className="product-price">
                                                            ₹{product.discountedPrice || product.price}
                                                        </Typography>
                                                    </TableCell>

                                                    <TableCell>
                                                        {product.stock || 'Available'}
                                                    </TableCell>

                                                    <TableCell align="center">

                                                        <IconButton
                                                            color="primary"
                                                            onClick={() => openEditDialog(product)}
                                                        >
                                                            <Edit />
                                                        </IconButton>

                                                        <IconButton
                                                            color="error"
                                                            onClick={() => deleteProduct(product._id)}
                                                        >
                                                            <Delete />
                                                        </IconButton>

                                                    </TableCell>

                                                </TableRow>

                                            ))}

                                        </TableBody>

                                    </Table>

                                </TableContainer>

                            )}

                        </Box>

                    )}

                    {tab === 2 && (

                        <Box className="admin-content">

                            <Box className="section-header">

                                <Box><Typography variant="h6" className="section-title">
                                        Customer Orders
                                    </Typography>

                                    <Typography className="section-description">
                                        Manage customer orders and delivery progress
                                    </Typography>

                                </Box>

                                <Button
                                    variant="outlined"
                                    startIcon={<Refresh />}
                                    onClick={getOrders}
                                >
                                    Refresh Orders
                                </Button>

                            </Box>

                            {loadingOrders ? (

                                <Box className="admin-empty">
                                    <Typography>Loading orders...</Typography>
                                </Box>

                            ) : orders.length === 0 ? (

                                <Box className="admin-empty">
                                    <ShoppingBag />
                                    <Typography>No customer orders yet</Typography>
                                </Box>

                            ) : (

                                <Stack spacing={2.5}>

                                    {orders.map((order) => (

                                        <Card
                                            key={order._id}
                                            className="order-card"
                                            elevation={0}
                                        >

                                            <CardContent>

                                                <Box className="order-card-header">

                                                    <Box>

                                                        <Typography className="order-id">
                                                            {order.orderId}
                                                        </Typography>

                                                        <Typography className="product-small">
                                                            {order.orderDate
                                                                ? new Date(order.orderDate).toLocaleString()
                                                                : ''}
                                                        </Typography>

                                                    </Box>

                                                    <Chip
                                                        label={order.deliveryProgress || 'Order Received'}
                                                        color={getStatusColor(order.deliveryProgress)}
                                                    />

                                                </Box>

                                                <Divider sx={{ my: 2 }} />

                                                <Grid container spacing={2}>

                                                    <Grid item xs={12} md={6}>

                                                        <Typography className="order-section-label">
                                                            CUSTOMER DETAILS
                                                        </Typography>

                                                        <Typography className="order-customer-name">
                                                            {order.customerName}
                                                        </Typography>

                                                        <Typography className="order-detail">
                                                            {order.email}
                                                        </Typography>

                                                        <Typography className="order-detail">
                                                            {order.phone}
                                                        </Typography>

                                                        <Typography className="order-detail">
                                                            {order.address}, {order.city}, {order.state} - {order.pincode}
                                                        </Typography>

                                                    </Grid>

                                                    <Grid item xs={12} md={6}>

                                                        <Typography className="order-section-label">
                                                            ORDER DETAILS
                                                        </Typography>

                                                        {(order.items || []).map((item, index) => (

                                                            <Box
                                                                key={index}
                                                                className="order-item"
                                                            >

                                                                <Avatar
                                                                    variant="rounded"
                                                                    src={item.image}
                                                                >
                                                                    {item.productName?.charAt(0)}
                                                                </Avatar>

                                                                <Box sx={{ flex: 1 }}>

                                                                    <Typography className="product-name">
                                                                        {item.productName}
                                                                    </Typography>

                                                                    <Typography className="product-small">
                                                                        Quantity: {item.quantity}
                                                                    </Typography>

                                                                </Box>

                                                                <Typography className="product-price">
                                                                    ₹{item.price}
                                                                </Typography>

                                                            </Box>

                                                        ))}

                                                        <Typography className="order-total">
                                                            Total: ₹{Number(order.totalPrice || 0).toLocaleString('en-IN')}
                                                        </Typography>

                                                    </Grid>

                                                </Grid>

                                                <Divider sx={{ my: 2 }} />

                                                <Grid container spacing={2}>

                                                    <Grid item xs={12} sm={6}>

                                                        <Typography className="order-section-label">
                                                            DELIVERY STATUS
                                                        </Typography>

                                                        <TextField
                                                            select
                                                            fullWidth
                                                            size="small"
                                                            value={order.deliveryProgress || 'Order Received'}
                                                            onChange={(e) =>
                                                                updateDeliveryStatus(
                                                                    order.orderId,
                                                                    e.target.value
                                                                )
                                                            }
                                                        >

                                                            {deliveryStatuses.map((status) => (

                                                                <MenuItem
                                                                    key={status}
                                                                    value={status}
                                                                >
                                                                    {status}
                                                                </MenuItem>

                                                            ))}

                                                        </TextField>

                                                    </Grid>

                                                    <Grid item xs={12} sm={6}>

                                                        <Typography className="order-section-label">
                                                            PAYMENT STATUS
                                                        </Typography>

                                                        <TextField
                                                            select
                                                            fullWidth
                                                            size="small"
                                                            value={order.paymentStatus || 'Pending'}
                                                            onChange={(e) =>
                                                                updatePaymentStatus(
                                                                    order.orderId,
                                                                    e.target.value
                                                                )
                                                            }
                                                        >

                                                            {paymentStatuses.map((status) => (

                                                                <MenuItem
                                                                    key={status}
                                                                    value={status}
                                                                >
                                                                    {status}
                                                                </MenuItem>

                                                            ))}

                                                        </TextField>

                                                    </Grid>

                                                </Grid>

                                                <Box className="payment-info">

                                                    <Typography>
                                                        Payment Method: <strong>{order.paymentMethod || 'Cash on Delivery'}</strong>
                                                    </Typography>

                                                    <Chip
                                                        size="small"
                                                        label={order.paymentStatus || 'Pending'}
                                                        color={getStatusColor(order.paymentStatus)}
                                                    />

                                                </Box>

                                            </CardContent>

                                        </Card>

                                    ))}

                                </Stack>

                            )}

                        </Box>

                    )}

                </Paper>

            </Container>

            <Dialog
                open={editOpen}
                onClose={() => {
                    if (!savingProduct) {
                        setEditOpen(false);
                    }
                }}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle className="edit-dialog-title">

                    Edit Product

                    <IconButton
                        onClick={() => setEditOpen(false)}
                        disabled={savingProduct}
                    >
                        <Close />
                    </IconButton>

                </DialogTitle>

                <DialogContent dividers>

                    <Stack spacing={2} sx={{ pt: 1 }}>

                        <TextField
                            label="Product Name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Category"
                            name="category"
                            value={formData.category}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Original Price"
                            name="price"
                            value={formData.price}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Discounted Price"
                            name="discountedPrice"
                            value={formData.discountedPrice}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Offer Percentage"
                            name="offerPercentage"
                            value={formData.offerPercentage}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Ratings"
                            name="ratings"
                            value={formData.ratings}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Ratings Users"
                            name="ratingsUsers"
                            value={formData.ratingsUsers}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Stock"
                            name="stock"
                            value={formData.stock}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Image URL"
                            name="image"
                            value={formData.image}
                            onChange={handleInputChange}
                            fullWidth
                        />

                        <TextField
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            multiline
                            rows={3}
                            fullWidth
                        />

                    </Stack>

                </DialogContent><DialogActions sx={{ p: 2 }}>

                    <Button
                        onClick={() => setEditOpen(false)}
                        color="inherit"
                        disabled={savingProduct}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={updateProduct}
                        className="admin-primary-button"
                        disabled={savingProduct}
                    >
                        {savingProduct ? 'Saving...' : 'Save Changes'}
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>
    );

}

export default AdminDashboard;
