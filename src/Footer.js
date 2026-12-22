import React from 'react';
import { Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Grid,
    IconButton
} from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import EmailIcon from '@mui/icons-material/Email';
import './Footer.css';

function Footer() {
    return (
        <Box component="footer" className="footer">
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                        <Box className="footer-logo">
                            <StorefrontIcon />
                            <Typography variant="h5">ShoppingZone</Typography>
                        </Box>
                        <Typography className="footer-description">
                            Discover your style with ShopEase. Explore fashion,
                            find your favourites and enjoy a simple shopping experience.
                        </Typography>
                        <Box className="footer-social">
                            <IconButton aria-label="Instagram">
                                <InstagramIcon />
                            </IconButton>
                            <IconButton aria-label="Facebook">
                                <FacebookIcon />
                            </IconButton>
                            <IconButton aria-label="YouTube">
                                <YouTubeIcon />
                            </IconButton>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <Typography className="footer-heading">Quick Links</Typography>
                        <Link to="/" className="footer-link">Home</Link>
                        <Link to="/shop" className="footer-link">Shop</Link>
                        <Link to="/wishlist" className="footer-link">Wishlist</Link>
                        <Link to="/cart" className="footer-link">Cart</Link>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Typography className="footer-heading">Customer Support</Typography>
                        <Link to="/track-order" className="footer-link">Track Order</Link>
                        <Link to="/login" className="footer-link">My Account</Link>
                        <Typography className="footer-link">Contact Us</Typography>
                        <Typography className="footer-link">Frequently Asked Questions</Typography>
                    </Grid>

                    <Grid item xs={12} md={3}>
                        <Typography className="footer-heading">Get in Touch</Typography>
                        <Box className="footer-contact">
                            <EmailIcon />
                            <Typography>support@shopease.com</Typography>
                        </Box>
                        <Typography className="footer-description">
                            We're here to help you with your shopping experience.
                        </Typography>
                    </Grid>
                </Grid>

                <Box className="footer-bottom">
                    <Typography>
                        © 2026 ShopEase. All Rights Reserved.
                    </Typography>
                    <Typography>Designed with ❤️ for fashion lovers</Typography>
                </Box>
            </Container>
        </Box>
    );
}

export default Footer;