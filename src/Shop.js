import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import {
    Container,
    Typography,
    Box,
    Card,
    CardMedia,
    CardContent,
    Button,
    TextField,
    MenuItem,
    Chip,
    Dialog,
    DialogContent,
    IconButton
} from '@mui/material';

import './Shop.css';

const categories = [
    "Sarees",
    "Kurtis & Kurtas",
    "Western Wear",
    "Dresses & Gowns",
    "Tops & T-Shirts",
    "Jeans & Trousers",
    "Cosmetics",
    "Women's Footwear",
    "Handbags & Wallets",
    "Jewellery & Accessories",
    "Women's Watches",
    "Sunglasses",
    "Women's Travel Bags",
    "Skirts",
    "Hair Clips",
    "Women's Phone Cases"
];


const productData = [

   
    {
        id: 1, name: "Traditional Silk Saree", category: "Sarees",
        price: 3500, discountedPrice: 2499, offerPercentage: 29,
        ratings: 4.5, ratingsUsers: 120,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeT0ai-mrcbtnS_r3JJyaO-TXf0EBkIcVbZQxZWNpP9Q&s=10",
        description: "Beautiful traditional silk saree for festive occasions.",
        stock: 20
    },
    {
        id: 2, name: "Designer Wedding Saree", category: "Sarees",
        price: 4500, discountedPrice: 3299, offerPercentage: 27,
        ratings: 4.7, ratingsUsers: 95,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA2PO6JnNl_-Ouz9a2_Efqn_zh5e09G9JEEPl3Hbe7mg&s=10",
        description: "Elegant designer saree with a beautiful festive look.",
        stock: 15
    },
    {
        id: 3, name: "Printed Cotton Saree", category: "Sarees",
        price: 1800, discountedPrice: 1299, offerPercentage: 28,
        ratings: 4.2, ratingsUsers: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMFdBKffGpUJigIXQjJbjSEZv5wn8RNbgZvLMXaEP1aA&s=10",
        description: "Comfortable printed cotton saree for everyday wear.",
        stock: 30
    },
    {
        id: 4, name: "Party Wear Saree", category: "Sarees",
        price: 2800, discountedPrice: 1999, offerPercentage: 29,
        ratings: 4.4, ratingsUsers: 110,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2xxGGJk62uvWxWFnO1dPuo0XZa1thFTe6RXP4gEWThw&s=10",
        description: "Stylish party wear saree for special celebrations.",
        stock: 12
    },
    {
        id: 5, name: "Soft Georgette Saree", category: "Sarees",
        price: 2200, discountedPrice: 1599, offerPercentage: 27,
        ratings: 4.3, ratingsUsers: 75,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYSaSzS4eup1Lp0HBeTgBeUPfMXkUMcIAT4qt1c8an4Q&s=10",
        description: "Lightweight georgette saree with an elegant finish.",
        stock: 18
    },

    {
        id: 6, name: "Floral Printed Kurti", category: "Kurtis & Kurtas",
        price: 1200, discountedPrice: 799, offerPercentage: 33,
        ratings: 4.4, ratingsUsers: 145,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ODKUbz22y4OXRne5u7l1wDLVmM-W3_KvBSty6GWSvg&s=10",
        description: "Beautiful floral kurti suitable for casual outings.",
        stock: 25
    },
    {
        id: 7, name: "Straight Cut Kurti", category: "Kurtis & Kurtas",
        price: 1500, discountedPrice: 999, offerPercentage: 33,
        ratings: 4.5, ratingsUsers: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5I_b9V0a5bJtubGHXHGII5IYZLkZkN2aSYBnTraeXiQ&s=10",
        description: "Elegant straight cut kurti for daily and office wear.",
        stock: 20
    },
    {
        id: 8, name: "Embroidered Kurta", category: "Kurtis & Kurtas",
        price: 2000, discountedPrice: 1499, offerPercentage: 25,
        ratings: 4.6, ratingsUsers: 105,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_8xjIwFFtmVazvY_g_KowOxjmU1DGmw9lCi-s84Uazw&s=10",
        description: "Traditional embroidered kurta with detailed design.",
        stock: 16
    },
    {
        id: 9, name: "Anarkali Kurti", category: "Kurtis & Kurtas",
        price: 1800, discountedPrice: 1299, offerPercentage: 28,
        ratings: 4.3, ratingsUsers: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa9wmogVxs2TcDQPsFRotTgwUspeOGYsVGjXA4hbBrHA&s=10",
        description: "Flowy Anarkali kurti for festive occasions.",
        stock: 14
    },
    {
        id: 10, name: "Casual Cotton Kurta", category: "Kurtis & Kurtas",
        price: 1100, discountedPrice: 749, offerPercentage: 32,
        ratings: 4.2, ratingsUsers: 70,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlPcO1UK2rFyFnxEUJd0uPlQiuOsW-EDndslZPaO65aw&s=10",
        description: "Soft cotton kurta for comfortable everyday use.",
        stock: 22
    },

  
    {
        id: 11, name: "Casual Denim Outfit", category: "Western Wear",
        price: 2200, discountedPrice: 1599, offerPercentage: 27,
        ratings: 4.5, ratingsUsers: 130,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtZSUTYmaK_tGIySpvh1IqewKjK_7w7tjbGfa6rKkgVQ&s",
        description: "Trendy western outfit for casual outings.",
        stock: 20
    },
    {
        id: 12, name: "Women's Casual Outfit", category: "Western Wear",
        price: 1800, discountedPrice: 1299, offerPercentage: 28,
        ratings: 4.3, ratingsUsers: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb4oYcd1oSMCHJsANChBgJTub0ncSTxupR48jdaB96yg&s=10",
        description: "Modern casual outfit with a stylish look.",
        stock: 18
    },
    {
        id: 13, name: "Stylish Street Wear", category: "Western Wear",
        price: 2500, discountedPrice: 1799, offerPercentage: 28,
        ratings: 4.6, ratingsUsers: 115,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
        description: "Trendy streetwear outfit for everyday fashion.",
        stock: 12
    },
    {
        id: 14, name: "Modern Casual Wear", category: "Western Wear",
        price: 1900, discountedPrice: 1399, offerPercentage: 26,
        ratings: 4.4, ratingsUsers: 80,
        image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600",
        description: "Comfortable and modern western fashion outfit.",
        stock: 25
    },
    {
        id: 15, name: "Trendy Fashion Set", category: "Western Wear",
        price: 2800, discountedPrice: 1999, offerPercentage: 29,
        ratings: 4.7, ratingsUsers: 100,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
        description: "Fashionable outfit for parties and casual events.",
        stock: 10
    },

    {
        id: 16, name: "Floral Summer Dress", category: "Dresses & Gowns",
        price: 1800, discountedPrice: 1199, offerPercentage: 33,
        ratings: 4.5, ratingsUsers: 120,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
        description: "Beautiful floral summer dress with a comfortable fit.",
        stock: 20
    },
    {
        id: 17, name: "Elegant Party Gown", category: "Dresses & Gowns",
        price: 3500, discountedPrice: 2499, offerPercentage: 29,
        ratings: 4.8, ratingsUsers: 140,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600",
        description: "Elegant gown for parties and special occasions.",
        stock: 12
    },
    {
        id: 18, name: "Long Maxi Dress", category: "Dresses & Gowns",
        price: 2200, discountedPrice: 1599, offerPercentage: 27,
        ratings: 4.4, ratingsUsers: 95,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
        description: "Stylish long maxi dress for a graceful appearance.",
        stock: 17
    },
    {
        id: 19, name: "Black Evening Dress", category: "Dresses & Gowns",
        price: 2600, discountedPrice: 1899, offerPercentage: 27,
        ratings: 4.6, ratingsUsers: 110,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
        description: "Classic black dress for evening celebrations.",
        stock: 15
    },
    {
        id: 20, name: "Casual Midi Dress", category: "Dresses & Gowns",
        price: 1700, discountedPrice: 1199, offerPercentage: 29,
        ratings: 4.3, ratingsUsers: 75,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
        description: "Comfortable midi dress for casual occasions.",
        stock: 22
    },

  
    {
        id: 21, name: "White Casual Top", category: "Tops & T-Shirts",
        price: 900, discountedPrice: 599, offerPercentage: 33,
        ratings: 4.4, ratingsUsers: 130,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ADLGt9fzleQvQ7RS7Uhb1x4tNC_A5UjsVrJyVeOLrw&s=10",
        description: "Simple and stylish white casual top.",
        stock: 30
    },
    {
        id: 22, name: "Printed Women's T-Shirt", category: "Tops & T-Shirts",
        price: 750, discountedPrice: 499, offerPercentage: 33,
        ratings: 4.2, ratingsUsers: 90,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600",
        description: "Soft printed T-shirt for everyday wear.",
        stock: 25
    },
    {
        id: 23, name: "Stylish Crop Top", category: "Tops & T-Shirts",
        price: 1100, discountedPrice: 799, offerPercentage: 27,
        ratings: 4.5, ratingsUsers: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4J2eGn4MBj8C5VchVcgfwDcGxg5Z5dQp4l3xu3XHv1Q&s=10",
        description: "Trendy crop top for modern casual styling.",
        stock: 18
    },
    {
        id: 24, name: "Floral Peplum Top", category: "Tops & T-Shirts",
        price: 1300, discountedPrice: 899, offerPercentage: 31,
        ratings: 4.6, ratingsUsers: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWL4k7c2RfOwS6Sk0QdrFX74QnqUiJxuge5FCGAD3G-A&s=10",
        description: "Beautiful floral peplum top for casual occasions.",
        stock: 16
    },
    {
        id: 25, name: "Striped Casual Top", category: "Tops & T-Shirts",
        price: 1000, discountedPrice: 699, offerPercentage: 30,
        ratings: 4.3, ratingsUsers: 65,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcRBekW_hcamQd-ZLzv0tglJnQ_LsbIfnCg2UlW1Nx4g&s=10",
        description: "Comfortable striped top for everyday outfits.",
        stock: 20
    },

    // JEANS & TROUSERS
    {
        id: 26, name: "Blue Slim Fit Jeans", category: "Jeans & Trousers",
        price: 1800, discountedPrice: 1299, offerPercentage: 28,
        ratings: 4.5, ratingsUsers: 150,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
        description: "Classic blue slim fit jeans for everyday wear.",
        stock: 25
    },
    {
        id: 27, name: "Black Straight Jeans", category: "Jeans & Trousers",
        price: 1900, discountedPrice: 1399, offerPercentage: 26,
        ratings: 4.4, ratingsUsers: 110,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ2NzfzCYLh_eusHBTBBj-53OnCNxSfmHQ6YsKtDX-tEJYuec7eix4TzbnXqSB7uIr8hdfnztSpt7r0APe8HYimbYR2CJJUa-vOeIfk5v7298PMEsILMjZY&usqp=CAc",
        description: "Stylish black straight fit jeans.",
        stock: 20
    },
    {
        id: 28, name: "Wide Leg Trousers", category: "Jeans & Trousers",
        price: 1600, discountedPrice: 1099, offerPercentage: 31,
        ratings: 4.3, ratingsUsers: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH0gXlvt5OVGQh-AVeN6l28Dei8tc8qIH344b0Kiwlqw&s=10",
        description: "Comfortable wide leg trousers for office and casual wear.",
        stock: 18
    },
    {
        id: 29, name: "High Waist Jeans", category: "Jeans & Trousers",
        price: 2100, discountedPrice: 1499, offerPercentage: 29,
        ratings: 4.6, ratingsUsers: 125,
        image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600",
        description: "Trendy high waist jeans with a flattering fit.",
        stock: 15
    },
    {
        id: 30, name: "Formal Black Trousers", category: "Jeans & Trousers",
        price: 1700, discountedPrice: 1199, offerPercentage: 29,
        ratings: 4.2, ratingsUsers: 70,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEhVsMQm4APPIyt5hpOvBRfHrlNebG9PwHwdu3208K1g&s=10",
        description: "Formal trousers suitable for office wear.",
        stock: 22
    },

    
    {
        id: 31,
        name: "Matte Liquid Lipstick",
        category: "Cosmetics",
        price: 899,
        discountedPrice: 599,
        offerPercentage: 33,
        ratings: 4.7,
        ratingsUsers: 115,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi2qkGbn6p6nzuiasF6Geh2PLxgII7Cf_cHDvg0vHUEA&s=10",
        description: "Long-lasting matte liquid lipstick with a smooth finish.",
        stock: 25
    },
    {
        id: 32,
        name: "Makeup Foundation",
        category: "Cosmetics",
        price: 1299,
        discountedPrice: 999,
        offerPercentage: 23,
        ratings: 4.5,
        ratingsUsers: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ2GQT6KxTFIRRAgQgo1HLzh_7nworcb4oqZsefk0y9g&s=10",
        description: "Lightweight foundation for an even and natural-looking finish.",
        stock: 20
    },
    {
        id: 33,
        name: "Eye Shadow Palette",
        category: "Cosmetics",
        price: 1499,
        discountedPrice: 1099,
        offerPercentage: 27,
        ratings: 4.4,
        ratingsUsers: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSknZe0INQdULpr-jNoFBq72oFhj7TtW95SyTvByHn4Zg&s=10",
        description: "Beautiful eye shadow shades for everyday and party makeup.",
        stock: 18
    },
    {
        id: 34,
        name: "Makeup Brush Set",
        category: "Cosmetics",
        price: 1100,
        discountedPrice: 799,
        offerPercentage: 27,
        ratings: 4.8,
        ratingsUsers: 150,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5nJzdGtbNLBfARVdYNYhITtGBGev8AzGMuHFYpBoXGQ&s=10",
        description: "Professional makeup brush set for smooth and easy application.",
        stock: 15
    },
    {
        id: 35,
        name: "Compact Face Powder",
        category: "Cosmetics",
        price: 950,
        discountedPrice: 699,
        offerPercentage: 26,
        ratings: 4.3,
        ratingsUsers: 75,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCLmCGCNs8rL7IPbkOO2meNurVbnEJkgphBL1i-QPdGg&s=10",
        description: "Lightweight compact powder for a smooth matte finish.",
        stock: 22
    },

   {
        id: 36, name: "Elegant Women's Heels", category: "Women's Footwear",
        price: 1800, discountedPrice: 1299, offerPercentage: 28,
        ratings: 4.5, ratingsUsers: 120,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
        description: "Elegant heels for parties and special occasions.",
        stock: 20
    },
    {
        id: 37, name: "Casual White Sneakers", category: "Women's Footwear",
        price: 2200, discountedPrice: 1599, offerPercentage: 27,
        ratings: 4.6, ratingsUsers: 145,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        description: "Comfortable sneakers for everyday walking.",
        stock: 18
    },
    {
        id: 38, name: "Traditional Flat Sandals", category: "Women's Footwear",
        price: 1100, discountedPrice: 799, offerPercentage: 27,
        ratings: 4.3, ratingsUsers: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQak5Q_DxkJFD1jJ5RGsfKbT_JXIHS1hp5lfMcR-JuyNw&s=10",
        description: "Stylish flat sandals for daily use.",
        stock: 25
    },
    {
        id: 39, name: "Classic Women's Boots", category: "Women's Footwear",
        price: 2800, discountedPrice: 1999, offerPercentage: 29,
        ratings: 4.4, ratingsUsers: 95,
        image: "https://yoholife.in/cdn/shop/files/IMG_3103.webp?v=1763531551",
        description: "Fashionable boots for a modern look.",
        stock: 10
    },
    {
        id: 40, name: "Party Wear Sandals", category: "Women's Footwear",
        price: 1500, discountedPrice: 999, offerPercentage: 33,
        ratings: 4.2, ratingsUsers: 70,
        image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600",
        description: "Beautiful party wear sandals.",
        stock: 15
    },

  
    {
        id: 41, name: "Classic Brown Handbag", category: "Handbags & Wallets",
        price: 2500, discountedPrice: 1799, offerPercentage: 28,
        ratings: 4.6, ratingsUsers: 110,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        description: "Elegant handbag with spacious storage.",
        stock: 15
    },
    {
        id: 42, name: "Women's Shoulder Bag", category: "Handbags & Wallets",
        price: 2000, discountedPrice: 1399, offerPercentage: 30,
        ratings: 4.4, ratingsUsers: 90,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
        description: "Stylish shoulder bag for everyday use.",
        stock: 20
    },
    {
        id: 43, name: "Mini Fashion Handbag", category: "Handbags & Wallets",
        price: 1700, discountedPrice: 1199, offerPercentage: 29,
        ratings: 4.3, ratingsUsers: 75,
        image: "https://cdn.cartpe.in/images/gallery_md/b68522f5-f807-4a9c-8a38-f3bc22225c18.webp",
        description: "Compact mini handbag for parties and outings.",
        stock: 18
    },
    {
        id: 44, name: "Designer Tote Bag", category: "Handbags & Wallets",
        price: 2300, discountedPrice: 1699, offerPercentage: 26,
        ratings: 4.5, ratingsUsers: 100,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
        description: "Spacious tote bag for shopping and work.",
        stock: 14
    },
    {
        id: 45, name: "Stylish Wallet", category: "Handbags & Wallets",
        price: 900, discountedPrice: 599, offerPercentage: 33,
        ratings: 4.2, ratingsUsers: 65,
        image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600",
        description: "Compact wallet with useful storage sections.",
        stock: 25
    },

  
    {
        id: 46, name: "Traditional Gold Necklace", category: "Jewellery & Accessories",
        price: 2500, discountedPrice: 1799, offerPercentage: 28,
        ratings: 4.7, ratingsUsers: 130,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        description: "Beautiful traditional necklace for festive wear.",
        stock: 12
    },
    {
        id: 47, name: "Pearl Earring Set", category: "Jewellery & Accessories",
        price: 1200, discountedPrice: 799, offerPercentage: 33,
        ratings: 4.5, ratingsUsers: 100,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Elegant pearl earrings for special occasions.",
        stock: 20
    },
    {
        id: 48, name: "Fashion Bracelet", category: "Jewellery & Accessories",
        price: 850, discountedPrice: 599, offerPercentage: 30,
        ratings: 4.3, ratingsUsers: 75,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600",
        description: "Trendy bracelet to complete your outfit.",
        stock: 30
    },
    {
        id: 49, name: "Designer Ring", category: "Jewellery & Accessories",
        price: 1500, discountedPrice: 999, offerPercentage: 33,
        ratings: 4.6, ratingsUsers: 95,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
        description: "Beautiful designer ring with an elegant finish.",
        stock: 15
    },
    {
        id: 50, name: "Fashion Sunglasses", category: "Jewellery & Accessories",
        price: 1300, discountedPrice: 899, offerPercentage: 31,
        ratings: 4.4, ratingsUsers: 85,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        description: "Stylish sunglasses for a fashionable look.",
        stock: 22
    },
        
    {
        id: 51, name: "Rose Gold Women's Watch", category: "Women's Watches",
        price: "3500", discountedPrice: "2499", offerPercentage: "29",
        ratings: "4.6", ratingsUsers: "120",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
        description: "Elegant rose gold wristwatch for women.",
        stock: "20"
    },
    {
        id: 52, name: "Classic Silver Watch", category: "Women's Watches",
        price: "2800", discountedPrice: "1999", offerPercentage: "29",
        ratings: "4.5", ratingsUsers: "95",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",
        description: "Stylish silver watch for everyday use.",
        stock: "15"
    },
    {
        id: 53, name: "Luxury Golden Watch", category: "Women's Watches",
        price: "4200", discountedPrice: "3299", offerPercentage: "21",
        ratings: "4.7", ratingsUsers: "110",
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600",
        description: "Premium golden watch for special occasions.",
        stock: "18"
    },
    {
        id: 54, name: "Minimalist Leather Watch", category: "Women's Watches",
        price: "2200", discountedPrice: "1599", offerPercentage: "27",
        ratings: "4.3", ratingsUsers: "75",
        image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600",
        description: "Minimalist watch with a comfortable strap.",
        stock: "22"
    },
    {
        id: 55, name: "Fashion Dial Watch", category: "Women's Watches",
        price: "3000", discountedPrice: "2199", offerPercentage: "27",
        ratings: "4.4", ratingsUsers: "85",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",
        description: "Beautiful fashion watch for women.",
        stock: "16"
    },

    
    {
        id: 56, name: "Classic Black Sunglasses", category: "Sunglasses",
        price: "1500", discountedPrice: "999", offerPercentage: "33",
        ratings: "4.5", ratingsUsers: "130",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        description: "Classic black sunglasses with a stylish frame.",
        stock: "25"
    },
    {
        id: 57, name: "Round Frame Sunglasses", category: "Sunglasses",
        price: "1800", discountedPrice: "1199", offerPercentage: "33",
        ratings: "4.4", ratingsUsers: "90",
        image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600",
        description: "Trendy round sunglasses for everyday fashion.",
        stock: "20"
    },
    {
        id: 58, name: "Brown Gradient Sunglasses", category: "Sunglasses",
        price: "2200", discountedPrice: "1599", offerPercentage: "27",
        ratings: "4.6", ratingsUsers: "105",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600",
        description: "Elegant gradient sunglasses.",
        stock: "18"
    },
    {
        id: 59, name: "Oversized Fashion Sunglasses", category: "Sunglasses",
        price: "1900", discountedPrice: "1299", offerPercentage: "32",
        ratings: "4.3", ratingsUsers: "80",
        image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600",
        description: "Oversized sunglasses for a fashionable look.",
        stock: "15"
    },
    {
        id: 60, name: "Cat Eye Sunglasses", category: "Sunglasses",
        price: "1600", discountedPrice: "1099", offerPercentage: "31",
        ratings: "4.5", ratingsUsers: "95",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        description: "Stylish cat eye sunglasses for women.",
        stock: "22"
    },

  
    {
        id: 61, name: "Large Travel Duffle Bag", category: "Women's Travel Bags",
        price: "2800", discountedPrice: "1999", offerPercentage: "29",
        ratings: "4.6", ratingsUsers: "115",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        description: "Spacious travel duffle bag for weekend trips.",
        stock: "18"
    },
    {
        id: 62, name: "Stylish Travel Backpack", category: "Women's Travel Bags",
        price: "2400", discountedPrice: "1699", offerPercentage: "29",
        ratings: "4.5", ratingsUsers: "100",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        description: "Comfortable backpack for travel and daily use.",
        stock: "20"
    },
    {
        id: 63, name: "Premium Cabin Trolley Bag", category: "Women's Travel Bags",
        price: "5500", discountedPrice: "4299", offerPercentage: "22",
        ratings: "4.7", ratingsUsers: "140",
        image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600",
        description: "Premium cabin luggage for comfortable travel.",
        stock: "12"
    },
    {
        id: 64, name: "Weekend Travel Bag", category: "Women's Travel Bags",
        price: "3200", discountedPrice: "2299", offerPercentage: "28",
        ratings: "4.4", ratingsUsers: "85",
        image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600",
        description: "Elegant weekend bag with spacious compartments.",
        stock: "16"
    },
    {
        id: 65, name: "Lightweight Travel Handbag", category: "Women's Travel Bags",
        price: "2100", discountedPrice: "1499", offerPercentage: "29",
        ratings: "4.3", ratingsUsers: "75",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        description: "Lightweight handbag for short trips.",
        stock: "24"
    },

  
    {
        id: 66, name: "Floral Printed Skirt", category: "Skirts",
        price: "1500", discountedPrice: "999", offerPercentage: "33",
        ratings: "4.5", ratingsUsers: "120",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600",
        description: "Beautiful floral skirt for casual outings.",
        stock: "20"
    },
    {
        id: 67, name: "Black Pleated Skirt", category: "Skirts",
        price: "1800", discountedPrice: "1299", offerPercentage: "28",
        ratings: "4.6", ratingsUsers: "95",
        image: "https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=600",
        description: "Elegant pleated skirt for everyday styling.",
        stock: "18"
    },
    {
        id: 68, name: "Denim Mini Skirt", category: "Skirts",
        price: "1700", discountedPrice: "1199", offerPercentage: "29",
        ratings: "4.4", ratingsUsers: "100",
        image: "https://images.unsplash.com/photo-1582142306909-195724d33ffc?w=600",
        description: "Trendy denim mini skirt.",
        stock: "15"
    },
    {
        id: 69, name: "Long Maxi Skirt", category: "Skirts",
        price: "2200", discountedPrice: "1599", offerPercentage: "27",
        ratings: "4.7", ratingsUsers: "110",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
        description: "Flowy long skirt for a graceful look.",
        stock: "14"
    },
    {
        id: 70, name: "Casual A-Line Skirt", category: "Skirts",
        price: "1400", discountedPrice: "899", offerPercentage: "36",
        ratings: "4.3", ratingsUsers: "70",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600",
        description: "Comfortable A-line skirt for daily wear.",
        stock: "22"
    },

    // HAIR CLIPS
    {
        id: 71, name: "Pearl Hair Clip Set", category: "Hair Clips",
        price: "500", discountedPrice: "299", offerPercentage: "40",
        ratings: "4.6", ratingsUsers: "150",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
        description: "Elegant pearl clips for special occasions.",
        stock: "40"
    },
    {
        id: 72, name: "Floral Hair Claw Clip", category: "Hair Clips",
        price: "450", discountedPrice: "249", offerPercentage: "45",
        ratings: "4.5", ratingsUsers: "120",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
        description: "Beautiful floral claw clip for everyday hairstyles.",
        stock: "35"
    },
    {
        id: 73, name: "Butterfly Hair Clips", category: "Hair Clips",
        price: "350", discountedPrice: "199", offerPercentage: "43",
        ratings: "4.4", ratingsUsers: "95",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
        description: "Cute butterfly clips for a stylish hairstyle.",
        stock: "50"
    },
    {
        id: 74, name: "Golden Hair Pin Set", category: "Hair Clips",
        price: "600", discountedPrice: "399", offerPercentage: "34",
        ratings: "4.7", ratingsUsers: "105",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600",
        description: "Decorative golden hair pins for festive styling.",
        stock: "30"
    },
    {
        id: 75, name: "Matte Hair Claw Clip", category: "Hair Clips",
        price: "400", discountedPrice: "249", offerPercentage: "38",
        ratings: "4.3", ratingsUsers: "80",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
        description: "Minimal matte claw clip for everyday use.",
        stock: "45"
    },

  
    {
        id: 76, name: "Floral Printed Phone Case", category: "Women's Phone Cases",
        price: "900", discountedPrice: "599", offerPercentage: "33",
        ratings: "4.5", ratingsUsers: "125",
        image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=600",
        description: "Beautiful floral phone case with a stylish finish.",
        stock: "30"
    },
    {
        id: 77, name: "Transparent Glitter Phone Case", category: "Women's Phone Cases",
        price: "800", discountedPrice: "499", offerPercentage: "38",
        ratings: "4.4", ratingsUsers: "100",
        image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=600",
        description: "Glitter phone case for a fashionable look.",
        stock: "25"
    },
    {
        id: 78, name: "Pink Designer Phone Case", category: "Women's Phone Cases",
        price: "1100", discountedPrice: "749", offerPercentage: "32",
        ratings: "4.6", ratingsUsers: "90",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600",
        description: "Elegant pink phone case with a modern design.",
        stock: "20"
    },
    {
        id: 79, name: "Cute Printed Phone Cover", category: "Women's Phone Cases",
        price: "750", discountedPrice: "449", offerPercentage: "40",
        ratings: "4.3", ratingsUsers: "85",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
        description: "Cute printed phone cover for everyday protection.",
        stock: "28"
    },
    {
        id: 80, name: "Premium Protective Phone Case", category: "Women's Phone Cases",
        price: "1300", discountedPrice: "899", offerPercentage: "31",
        ratings: "4.7", ratingsUsers: "110",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600",
        description: "Premium protective case with a stylish finish.",
        stock: "18"
    }
];

function Shop({
    products = [],
    addToCart,
    buyNow,
    cart = [],
    wishlist = [],
    addToWishlist,
    removeFromWishlist
}) {
    const location = useLocation();

    const getInitialCategory = () => {
        const selected = new URLSearchParams(location.search).get('category');

        if (selected === "Handbags & Accessories") {
            return "Handbags & Wallets";
        }

        return categories.includes(selected) ? selected : "All";
    };

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState(getInitialCategory);
    const [priceFilter, setPriceFilter] = useState('All');
    const [ratingFilter, setRatingFilter] = useState('All');
    const [sort, setSort] = useState('Default');
    const [selectedProduct, setSelectedProduct] = useState(null);

  
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        setSearch(params.get('search') || '');

        const selected = params.get('category');

        if (selected) {
            if (selected === "Handbags & Accessories") {
                setCategory("Handbags & Wallets");
            } else if (categories.includes(selected)) {
                setCategory(selected);
            }
        }
    }, [location.search]);

   
    const toggleWishlist = (product) => {
        const productId = product._id || product.id;

        const alreadyAdded = wishlist.some(
            item => (item._id || item.id) === productId
        );

        if (alreadyAdded) {
            removeFromWishlist(productId);
        } else {
            addToWishlist(product);
        }
    };

   
    const formatPrice = (value) => {
        return Number(
            String(value || 0).replace(/,/g, '')
        ).toLocaleString('en-IN');
    };

 
   const allProducts = products.length > 0 ? products : productData;

    let filteredProducts = allProducts.filter(product => {

        const productCategory = (product.category || '')
            .trim()
            .toLowerCase();

        const selectedCategory = category
            .trim()
            .toLowerCase();

        const matchCategory =
            category === 'All' ||
            productCategory === selectedCategory;

        const matchSearch =
            (product.name || '')
                .toLowerCase()
                .includes(search.toLowerCase());

        const price = Number(
            String(
                product.discountedPrice || product.price || 0
            ).replace(/,/g, '')
        );

        let matchPrice = true;

        if (priceFilter === 'Below 1000') {
            matchPrice = price < 1000;
        } else if (priceFilter === '1000-2000') {
            matchPrice = price >= 1000 && price <= 2000;
        } else if (priceFilter === 'Above 2000') {
            matchPrice = price > 2000;
        }

        const matchRating =
            ratingFilter === 'All' ||
            Number(product.ratings || 0) >= Number(ratingFilter);

        return (
            matchCategory &&
            matchSearch &&
            matchPrice &&
            matchRating
        );
    });
    if (sort === 'Price Low to High') {
        filteredProducts.sort(
            (a, b) =>
                Number(a.discountedPrice || a.price || 0) -
                Number(b.discountedPrice || b.price || 0)
        );
    } else if (sort === 'Price High to Low') {
        filteredProducts.sort(
            (a, b) =>
                Number(b.discountedPrice || b.price || 0) -
                Number(a.discountedPrice || a.price || 0)
        );
    } else if (sort === 'Top Rated') {
        filteredProducts.sort(
            (a, b) =>
                Number(b.ratings || 0) -
                Number(a.ratings || 0)
        );
    }

    const clearFilters = () => {
        setSearch('');
        setCategory('All');
        setPriceFilter('All');
        setRatingFilter('All');
        setSort('Default');
    };

  
    const cartCount = cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    return (
        <Container maxWidth="xl" className="shop-container">
            <Box className="shop-heading">

                <Typography variant="h4" className="shop-title">
                    Women's Fashion Collection
                </Typography>

                <Typography className="shop-subtitle">
                    Discover the latest trends and styles
                </Typography>

                <Typography className="shop-cart-count">
                    🛍️ Cart Items: {cartCount} | ❤️ Wishlist: {wishlist.length}
                </Typography>

            </Box>

            {/* FILTER SECTION */}
            <Box className="shop-filters">

                <TextField
                    label="Search Products"
                    size="small"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <TextField
                    select
                    label="Category"
                    size="small"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <MenuItem value="All">
                        All Categories
                    </MenuItem>

                    {categories.map(item => (
                        <MenuItem key={item} value={item}>
                            {item}
                        </MenuItem>
                    ))}
                </TextField>

                <TextField
                    select
                    label="Price"
                    size="small"
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value)}
                >
                    <MenuItem value="All">All Prices</MenuItem>
                    <MenuItem value="Below 1000">Below ₹1000</MenuItem>
                    <MenuItem value="1000-2000">₹1000 - ₹2000</MenuItem>
                    <MenuItem value="Above 2000">Above ₹2000</MenuItem>
                </TextField>

                <TextField
                    select
                    label="Rating"
                    size="small"
                    value={ratingFilter}
                    onChange={(e) => setRatingFilter(e.target.value)}
                >
                    <MenuItem value="All">All Ratings</MenuItem>
                    <MenuItem value="4">4 Stars & Above</MenuItem>
                    <MenuItem value="4.5">4.5 Stars & Above</MenuItem>
                </TextField>

                <TextField
                    select
                    label="Sort By"
                    size="small"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <MenuItem value="Default">Default</MenuItem>
                    <MenuItem value="Price Low to High">
                        Price: Low to High
                    </MenuItem>
                    <MenuItem value="Price High to Low">
                        Price: High to Low
                    </MenuItem>
                    <MenuItem value="Top Rated">
                        Top Rated
                    </MenuItem>
                </TextField>

                <Button
                    variant="outlined"
                    color="secondary"
                    onClick={clearFilters}
                >
                    Clear Filters
                </Button>

            </Box>

          
            <Typography className="shop-result-count">
                Showing {filteredProducts.length} products
            </Typography>

          
            <Box className="shop-grid">

                {filteredProducts.map(product => (

                    <Card
                        className="shop-card"
                        key={product._id || product.id}
                    >

                        <Box className="shop-image-wrapper">

                            <CardMedia
                                component="img"
                                image={product.image}
                                alt={product.name}
                                className="shop-card-image"
                                onClick={() => setSelectedProduct(product)}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src =
                                        'https://placehold.co/600x700/f5e8ed/333?text=Product+Image';
                                }}
                            />

                            <Chip
                                label={`${product.offerPercentage || 0}% OFF`}
                                className="shop-offer"
                            />

                            <IconButton
                                className="wishlist-button"
                                onClick={() => toggleWishlist(product)}
                                aria-label="Add to wishlist"
                            >
                                {wishlist.some(
                                    item =>
                                        (item._id || item.id) ===
                                        (product._id || product.id)
                                ) ? '❤️' : '♡'}
                            </IconButton>

                        </Box>

                        <CardContent className="shop-card-content">

                            <Typography
                                className="shop-product-name"
                                onClick={() => setSelectedProduct(product)}
                            >
                                {product.name}
                            </Typography>

                            <Typography className="shop-product-category">
                                {product.category}
                            </Typography>

                            <Typography className="shop-rating">
                                ⭐ {product.ratings || 0} ({product.ratingsUsers || 0} ratings)
                            </Typography>

                            <Box className="shop-price-section">

                                <Typography className="shop-discounted-price">
                                    ₹{formatPrice(product.discountedPrice || product.price)}
                                </Typography>

                                <Typography className="shop-original-price">
                                    ₹{formatPrice(product.price)}
                                </Typography>

                            </Box>

                            <Typography className="shop-stock">
                                {Number(product.stock) > 0
                                    ? `Stock: ${product.stock}`
                                    : "Out of Stock"}
                            </Typography>

                            <Box className="shop-card-actions">

                                <Button
                                    className="shop-buy-button"
                                    variant="contained"
                                    disabled={Number(product.stock) <= 0}
                                    onClick={() => buyNow(product)}
                                >
                                    Buy Now
                                </Button>

                                <Button
                                    className="shop-cart-button"
                                    variant="contained"
                                    disabled={Number(product.stock) <= 0}
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Cart
                                </Button>

                            </Box>

                        </CardContent>

                    </Card>

                ))}

            </Box>

         
            {filteredProducts.length === 0 && (
                <Box className="shop-empty">

                    <Typography variant="h6">
                        No products found
                    </Typography>

                    <Typography>
                        Try changing your search or filters.
                    </Typography>

                </Box>
            )}

        
            <Dialog
                open={Boolean(selectedProduct)}
                onClose={() => setSelectedProduct(null)}
                maxWidth="md"
                fullWidth
            >

                {selectedProduct && (

                    <DialogContent className="shop-dialog-content">

                        <IconButton
                            onClick={() => setSelectedProduct(null)}
                            className="shop-dialog-close"
                        >
                            ✕
                        </IconButton>

                        <Box className="shop-dialog-layout">

                            <Box>

                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    className="shop-dialog-image"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src =
                                            'https://placehold.co/600x700/f5e8ed/333?text=Product+Image';
                                    }}
                                />

                            </Box>

                            <Box className="shop-dialog-details">

                                <Typography variant="h5" fontWeight="bold">
                                    {selectedProduct.name}
                                </Typography>

                                <Typography color="text.secondary">
                                    {selectedProduct.category}
                                </Typography>

                                <Typography className="shop-rating">
                                    ⭐ {selectedProduct.ratings || 0}
                                    ({selectedProduct.ratingsUsers || 0} ratings)
                                </Typography>

                                <Typography className="shop-dialog-price">
                                    ₹{formatPrice(
                                        selectedProduct.discountedPrice ||
                                        selectedProduct.price
                                    )}
                                </Typography>

                                <Typography className="shop-original-price">
                                    MRP: ₹{formatPrice(selectedProduct.price)}
                                </Typography>

                                <Typography color="success.main">
                                    {selectedProduct.offerPercentage || 0}% Discount
                                </Typography>

                                <Typography>
                                    <strong>Description:</strong> {selectedProduct.description}
                                </Typography>

                                <Typography>
                                    <strong>Available Stock:</strong> {selectedProduct.stock}
                                </Typography>

                                <Box className="shop-dialog-actions">

                                    <Button
                                        variant="contained"
                                        className="shop-buy-button"
                                        disabled={Number(selectedProduct.stock) <= 0}
                                        onClick={() => buyNow(selectedProduct)}
                                    >
                                        Buy Now
                                    </Button>

                                    <Button
                                        variant="contained"
                                        className="shop-cart-button"
                                        disabled={Number(selectedProduct.stock) <= 0}
                                        onClick={() => addToCart(selectedProduct)}
                                    >
                                        Add to Cart
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        onClick={() => toggleWishlist(selectedProduct)}
                                    >
                                        {wishlist.some(
                                            item =>
                                                (item._id || item.id) ===
                                                (selectedProduct._id || selectedProduct.id)
                                        )
                                            ? "Remove Wishlist"
                                            : "Add Wishlist"}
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

export { productData };

export default Shop;


