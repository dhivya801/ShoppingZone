
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    Container,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Box,
    Button,
    Dialog,
    DialogContent,
    Chip
} from '@mui/material';

import './Home.css';

const categories = [
    {
        name: "Sarees",
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS9bPtN9nK_cq5DhZ-h7VpWRPuKVFuvyWExgu1EFsEyn75YxFU9v7DQ8MNnzn2k8XyEwcNWrPJKFTumqYBv1c-8lb_qGqEfoOfT2f1iIUk"
    },
    {
        name: "Kurtis & Kurtas",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjHlaoNu2eE8KxuEPngBE7gmG9VJ3UkE0-hJ00cz-S9w&s=10"
    },
    {
        name: "Western Wear",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        name: "Dresses & Gowns",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
        name: "Tops & T-Shirts",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7i31hKHlX-9XUNqDMA6ZbqwNlFNot9VbIarpt2sCkHg&s=10"
    },
    {
        name: "Jeans & Trousers",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600"
    },
    {
        name: "Women's Footwear",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
    },
    {
        name: "Handbags & Accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    }
];

const trendingProducts = [
    {
        id: 1,
        name: "Floral Printed Saree",
        category: "Sarees",
        price: 1899,
        discountedPrice: 1199,
        offerPercentage: 37,
        ratings: 4.5,
        ratingsUsers: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1opWNXtuQY9E00Rp_Ctbpg-MO8Ph3FIx2HKlYNotTfw&s=10",
        description: "Beautiful floral printed saree for festive occasions.",
        stock: 12
    },
    {
        id: 2,
        name: "Embroidered Anarkali Kurti",
        category: "Kurtis & Kurtas",
        price: 1599,
        discountedPrice: 999,
        offerPercentage: 38,
        ratings: 4.6,
        ratingsUsers: 95,
        image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=600",
        description: "Elegant embroidered Anarkali kurti.",
        stock: 15
    },
    {
        id: 3,
        name: "Women's Casual Jumpsuit",
        category: "Western Wear",
        price: 1799,
        discountedPrice: 1099,
        offerPercentage: 39,
        ratings: 4.4,
        ratingsUsers: 70,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
        description: "Trendy casual jumpsuit for everyday style.",
        stock: 10
    },
    {
        id: 4,
        name: "Elegant Evening Dress",
        category: "Dresses & Gowns",
        price: 2499,
        discountedPrice: 1599,
        offerPercentage: 36,
        ratings: 4.7,
        ratingsUsers: 110,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600",
        description: "Beautiful evening dress for special occasions.",
        stock: 8
    },
    {
        id: 5,
        name: "Women's Ribbed Crop Top",
        category: "Tops & T-Shirts",
        price: 899,
        discountedPrice: 549,
        offerPercentage: 39,
        ratings: 4.3,
        ratingsUsers: 65,
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600",
        description: "Comfortable and trendy ribbed crop top.",
        stock: 20
    },
    {
        id: 6,
        name: "High Waist Wide Leg Trousers",
        category: "Jeans & Trousers",
        price: 1699,
        discountedPrice: 1099,
        offerPercentage: 35,
        ratings: 4.5,
        ratingsUsers: 90,
        image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600",
        description: "Stylish high waist trousers for women.",
        stock: 14
    },
    {
        id: 7,
        name: "Women's Elegant Heels",
        category: "Women's Footwear",
        price: 1499,
        discountedPrice: 949,
        offerPercentage: 37,
        ratings: 4.4,
        ratingsUsers: 75,
        image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600",
        description: "Elegant heels suitable for parties and occasions.",
        stock: 16
    },
    {
        id: 8,
        name: "Premium Shoulder Bag",
        category: "Handbags & Accessories",
        price: 2199,
        discountedPrice: 1399,
        offerPercentage: 36,
        ratings: 4.6,
        ratingsUsers: 105,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
        description: "Premium shoulder bag with a stylish design.",
        stock: 11
    }
];

function Home({ products = [], addToCart, buyNow, cartCount = 0 }) {

    const navigate = useNavigate();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [message, setMessage] = useState('');
    const homeProducts = products.filter(product =>
        product.sourceKey &&
        product.sourceKey.startsWith('home-')
    );
    const displayProducts = homeProducts.length > 0
        ? homeProducts
        : trendingProducts;

    const imageError = (e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src =
            'https://placehold.co/600x500/f3e5e8/333333?text=Fashion+Product';
    };

    return (
    <Container maxWidth="xl" className="home-container">

            <Typography variant="h4" className="home-title">
                Explore Fashion Products
            </Typography>

            <Typography className="home-subtitle">
                Discover your favourite women's fashion
            </Typography>

            <Box className="category-grid">

                {categories.map((item, index) => (

                    <Card
                        key={index}
                        className="category-card"
                        onClick={() =>
                            navigate('/shop?category=' + encodeURIComponent(item.name))
                        }
                    >

                        <CardMedia
                            component="img"
                            image={item.image}
                            alt={item.name}
                            className="category-image"
                            onError={imageError}
                        />

                        <CardContent className="category-content">
                            <Typography className="category-name">
                                {item.name}
                            </Typography>
                        </CardContent>

                    </Card>

                ))}

            </Box>

            <Box className="trending-section">

                <Typography variant="h4" className="trending-title">
                    Explore New & Trending
                </Typography>

                <Typography className="trending-subtitle">
                    Discover our latest women's fashion collection
                </Typography>

                <Typography className="cart-count">
                    <span>Shopping Cart: {cartCount} items</span>
                </Typography>

                <Box className="trending-grid">

                    {displayProducts.map((item) => (

                        <Card
                            key={item._id || item.id}
                            className="trending-card"
                            onClick={() => {
                                setSelectedProduct(item);
                                setMessage('');
                            }}
                        >

                            <CardMedia
                                component="img"
                                image={item.image}
                                alt={item.name}
                                className="trending-image"
                                onError={imageError}
                            />

                            <CardContent className="trending-content">

                                <Typography className="trending-name">
                                    {item.name}
                                </Typography>

                                <Typography className="trending-category">
                                    {item.category}
                                </Typography>

                                <Typography className="trending-price">
                                    ₹{item.discountedPrice || item.price}
                                </Typography>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    size="small"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedProduct(item);
                                        setMessage('');
                                    }}
                                >
                                    View Details
                                </Button>

                            </CardContent>

                        </Card>

                    ))}

                </Box>

            </Box>

            <Dialog
                open={Boolean(selectedProduct)}
                onClose={() => setSelectedProduct(null)}
                maxWidth="md"
                fullWidth
            >

                {selectedProduct && (

                    <DialogContent className="details-dialog">

                        <Button
                            className="close-button"
                            onClick={() => setSelectedProduct(null)}
                        >
                            ✕
                        </Button>

                        <Box className="details-layout">

                            <Box>
                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    onError={imageError}
                                    className="details-image"
                                />
                            </Box>

                            <Box className="details-info">

                                <Chip
                                    label="Trending Product"
                                    color="secondary"
                                />

                                <Typography variant="h5" fontWeight="bold" mt={2}>
                                    {selectedProduct.name}
                                </Typography>

                                <Typography color="text.secondary" mt={1}>
                                    Category: {selectedProduct.category}
                                </Typography>

                                <Typography className="details-price">
                                    ₹{selectedProduct.discountedPrice || selectedProduct.price}
                                </Typography>

                                <Typography className="details-old-price">
                                    Original Price: ₹{selectedProduct.price}
                                </Typography>

                                <Typography color="success.main" fontWeight="bold" mt={1}>
                                    {selectedProduct.offerPercentage || 0}% OFF
                                </Typography>

                                <Typography mt={2}>
                                    ⭐ {selectedProduct.ratings || 0} / 5
                                    ({selectedProduct.ratingsUsers || 0} ratings)
                                </Typography>

                                <Typography fontWeight="bold" mt={3}>
                                    Product Description
                                </Typography>

                                <Typography color="text.secondary" mt={1}>
                                    {selectedProduct.description}
                                </Typography>

                                <Typography fontWeight="bold" mt={3}>
                                    Available Stock: {selectedProduct.stock}
                                </Typography>

                                {message && (
                                    <Typography color="success.main" mt={2}>
                                        {message}
                                    </Typography>
                                )}

                                <Box className="details-buttons">

                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        onClick={() => {
                                            addToCart(selectedProduct);
                                            setMessage(selectedProduct.name + " added to cart!");
                                        }}
                                        disabled={Number(selectedProduct.stock) <= 0}
                                    >
                                        Add to Cart
                                    </Button>

                                    <Button
                                        variant="contained"
                                        fullWidth
                                        onClick={() => {
                                            setSelectedProduct(null);
                                            buyNow(selectedProduct);
                                        }}
                                        disabled={Number(selectedProduct.stock) <= 0}
                                    >
                                        Buy Now
                                    </Button>

                                </Box>

                            </Box>

                        </Box>

                    </DialogContent>

                )}

            </Dialog>

        </Container>
    );
}

export { trendingProducts };

export default Home;
