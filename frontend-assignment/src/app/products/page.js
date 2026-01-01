"use client";

import { useEffect, useState } from "react";
import {
  Container, TextField, Button, Grid, Card, CardMedia, CardContent, Typography, MenuItem, Select
} from "@mui/material";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const LIMIT = 10;

  const fetchProducts = async () => {
    let url = `/api/products?limit=${LIMIT}&skip=${skip}`;

    if (search) url = `/api/products/search?q=${search}`;
    if (category) url = `/api/products/category/${category}`;

    const res = await fetch(url);
    const data = await res.json();
    setProducts(data.products);
  };

  useEffect(() => {
    fetchProducts();
  }, [skip, category, search]);

  const categories = ["smartphones", "laptops", "fragrances", "skincare", "groceries"];

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        Products
      </Typography>

      {/* Search */}
      <TextField
        label="Search products"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2 }}
      />

      {/* Category Filter */}
      <Select
        fullWidth
        displayEmpty
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        sx={{ mb: 3 }}
      >
        <MenuItem value="">All Categories</MenuItem>
        {categories.map((c) => (
          <MenuItem key={c} value={c}>{c}</MenuItem>
        ))}
      </Select>

      {/* Product List Grid */}
      <Grid container spacing={2}>
        {products?.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card
                sx={{
                    height: "100%",
                    borderRadius: "18px",
                    boxShadow: "0 4px 10px rgba(255,192,203,0.3)",
                    transition: "0.3s",
                    "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 8px 16px rgba(255,192,203,0.5)"
                    }
                }}
            >
              <CardMedia component="img" image={p.thumbnail} height="140" />
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>
                <Typography>₹{p.price}</Typography>
                <Link href={`/products/${p.id}`} style={{ color: "blue" }}>
                  View Details
                </Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      <Button sx={{ mt: 3, mr: 2 }} onClick={() => skip > 0 && setSkip(skip - LIMIT)}>Prev</Button>
      <Button sx={{ mt: 3 }} onClick={() => setSkip(skip + LIMIT)}>Next</Button>
    </Container>
  );
}
