
import React from 'react';
import { useNavigate } from 'react-router-dom';

import {
    Container,
    Typography,
    Card,
    CardMedia,
    CardContent,
    Box
} from '@mui/material';

import './Category.css';

const categories = [
    {
        name: "Sarees",
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTmGYyg5k89LPAwcbA6T4ulXJLp9DV_l82ocesJOS2piXbz6zAvOfl_nhP9DmjOF7IcundVv40SVYlKyaWCiu0mpNaBPti7F9LZoUgIWDI"
    },
    {
        name: "Kurtis & Kurtas",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpTqInp0xfFo_FPD8pKYxn_icxiNv7rL2eAqUJzcOqKQ&s=10"
    },
    {
        name: "Western Wear",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNiLqqqj-JNzhKQ8fMwDowyK7J0Kbr4dI2np4bl5Gt8g&s=10"
    },
    {
        name: "Dresses & Gowns",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtI6VxmOltY2cq4Mb12sFbeJaodZDH2zY4CCi6Fjxw3A&s=10"
    },
    {
        name: "Tops & T-Shirts",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjVl0rxD4lTx_zp6-osQoz_ZCeH9klfdWGoQccdZ4vWA&s=10"
    },
    {
        name: "Jeans & Trousers",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNd2zUktIdA3dZ8F3q2mgSE-OJmMXhbrig1gFoV1AZOA&s=10"
    },
    {
        name: "Ethnic Wear",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3MSbDrvMOf3amldXd7YMg5ufTJF4DHPlTNSM255q7kA&s=10"
    },
    {
        name: "Women's Footwear",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrUYeeajcMOKsz9hRHnSI0TVBaStVEVfXHdZhCxXPNVg&s=10"
    },
    {
        name: "Handbags & Wallets",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwjolAFA5RSyFHUKZunWHg48riKAKXcyZSATzfIDnZCA&s=10"
    },
    {
        name: "Jewellery & Accessories",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
    },
    {
        name: "Cosmetics",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
    },
    {
        name: "Women's Watches",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRZU7xWgB4B5OWC87co4UwRiqyq1ctWyhQp5_dHNvMGQ&s=10"
    },
    {
        name: "Sunglasses",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRlx0Gh0qi4Z2_V_cKvfewk4zPKyxQ9Bj4gzKi8kj3Ug&s=10"
    },
    {
        name: "Women's Travel Bags",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4hLSq_EyCseE5cStusyKfrtNc9S74SEAaKC0Y_bkyrw&s=10"
    },
    {
        name: "Skirts",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY3anVNngiPiUnO1Dr8aUJC5ebhoLAj76s_UfH5_YrsA&s=10"
    },
    {
        name: "Hair Clips",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsdQ06MAPLP63l9GRIFQeUoxoeIGDLxWlbhyrWhXItDg&s=10"
    },
    {
        name: "Women's Phone Cases",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG7BoGczzwhmjV4qdLuUKBqU0n_PJgqH-Ntxw9_cNEQg&s=10"
    }
];

function Category() {

    const navigate = useNavigate();

    return (
        <Container maxWidth="xl" className="category-page">

            <Typography variant="h4" className="category-page-title">
                Shop By Category
            </Typography>

            <Typography className="category-page-subtitle">
                Explore our complete women's fashion collection
            </Typography>

            <Box className="all-category-grid">

                {categories.map((item, index) => (

                    <Card
                        key={index}
                        className="all-category-card"
                        onClick={() =>
                            navigate('/shop?category=' + encodeURIComponent(item.name))
                        }
                    >

                        <CardMedia
                            component="img"
                            image={item.image}
                            alt={item.name}
                            className="all-category-image"
                        />

                        <CardContent>
                            <Typography className="all-category-name">
                                {item.name}
                            </Typography>
                        </CardContent>

                    </Card>

                ))}

            </Box>

        </Container>
    );
}

export default Category;
