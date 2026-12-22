
import React, { useState } from 'react';
import axios from 'axios';
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from '@mui/material/Button';
import './AddProduct.css';
import { useNavigate } from 'react-router-dom';
const AddProduct = ({ onProductAdded }) => {
const navigate = useNavigate();
const categories = [
    "Sarees",
    "Kurtis & Kurtas",
    "Western Wear",
    "Dresses & Gowns",
    "Tops & T-Shirts",
    "Jeans & Trousers",
    "Ethnic Wear",
    "Women's Footwear",
    "Handbags & Wallets",
    "Jewellery & Accessories",
    "Cosmetics",
    "Women's Watches",
    "Sunglasses",
    "Women's Travel Bags",
    "Skirts",
    "Hair Clips",
    "Women's Phone Cases"
  ];
const [Product, setProduct] = useState({
    name: sessionStorage.getItem("name") || "",
    category: sessionStorage.getItem("category") || "",
    price: sessionStorage.getItem("price") || "",
    discountedPrice: sessionStorage.getItem("discountedPrice") || "",
    offerPercentage: sessionStorage.getItem("offerPercentage") || "",
    ratings: sessionStorage.getItem("ratings") || "",
    ratingsUsers: sessionStorage.getItem("ratingsUsers") || "",
    image: sessionStorage.getItem("image") || "",
    description: sessionStorage.getItem("description") || "",
    stock: sessionStorage.getItem("stock") || ""
  });
const handleChange = (e) => {
let value = e.target.value;
  if (
      e.target.name === "price" ||
      e.target.name === "discountedPrice"
    ) {
      value = value.replace(/[^0-9,]/g, '');
    }

    setProduct({
      ...Product,
      [e.target.name]: value
    });

    sessionStorage.setItem(e.target.name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      Product.name === "" ||
      Product.category === "" ||
      Product.price === "" ||
      Product.discountedPrice === "" ||
      Product.image === ""
    ) {
      alert("Please fill all required fields");
      return;
    }

    axios.post('http://localhost:5000/add', Product)
      .then((res) => {

        if (res.data.success) {

          alert("Product Added Successfully");

          sessionStorage.removeItem("name");
          sessionStorage.removeItem("category");
          sessionStorage.removeItem("price");
          sessionStorage.removeItem("discountedPrice");
          sessionStorage.removeItem("offerPercentage");
          sessionStorage.removeItem("ratings");
          sessionStorage.removeItem("ratingsUsers");
          sessionStorage.removeItem("image");
          sessionStorage.removeItem("description");
          sessionStorage.removeItem("stock");

          if (onProductAdded) {
            onProductAdded();
          }

          navigate('/shop');

        } else {
          alert("Unable to Add Product");
        }

      })
      .catch(err => {
        console.log("Add Product Error:", err.response || err);
        alert("Unable to Add Product. Check Backend Server.");
      });
  };

  return (
    <div className="add-product-container">

      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit}>

        <div className="textField">

          <TextField
            required
            onChange={handleChange}
            name="name"
            value={Product.name}
            label="Product Name"
          />
          <TextField
            select
            label="Category"
            name="category"
            value={Product.category}
            onChange={handleChange}
            fullWidth
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            required
            type="text"
            name="price"
            onChange={handleChange}
            value={Product.price}
            label="Price"
            placeholder="Example: 15,000"
          />

          <TextField
            required
            type="text"
            name="discountedPrice"
            onChange={handleChange}
            value={Product.discountedPrice}
            label="Discounted Price"
            placeholder="Example: 12,000"
          />

          <TextField
            type="text"
            name="offerPercentage"
            onChange={handleChange}
            value={Product.offerPercentage}
            label="Offer Percentage"
          />

        </div>

        <div className="textField">

          <TextField
            type="number"
            name="ratings"
            onChange={handleChange}
            value={Product.ratings}
            label="Ratings"
          />

          <TextField
            type="number"
            name="ratingsUsers"
            onChange={handleChange}
            value={Product.ratingsUsers}
            label="Ratings Users"
          />

          <TextField
            required
            name="image"
            onChange={handleChange}
            value={Product.image}
            label="Image URL"
          />

          <TextField
            name="description"
            onChange={handleChange}
            value={Product.description}
            label="Description"
          />

          <TextField
            type="number"
            name="stock"
            onChange={handleChange}
            value={Product.stock}
            label="Stock"
          />

        </div>

        <div className="buttonTextField">
          <Button
            type="submit"
            variant="contained"
          >
            Add Product
          </Button>
        </div>

      </form>

    </div>
  );
};

export default AddProduct;
