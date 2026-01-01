"use client";
import { use, useEffect, useState } from "react";
import { Container, Typography, Button } from "@mui/material";

export default function ProductDetailPage(props) {
  const { id } = use(props.params);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`/api/product/${id}`);
      const data = await res.json();
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  return (
    <Container sx={{ mt: 5 }}>
      <Button onClick={() => history.back()} sx={{ mb: 2 }}>⬅ Back</Button>

      {product && (
        <>
          <Typography variant="h4" fontWeight="bold">{product.title}</Typography>
          <Typography>Price: ₹{product.price}</Typography>
          <Typography>Category: {product.category}</Typography>
          <Typography>Description: {product.description}</Typography>
        </>
      )}
    </Container>
  );
}
