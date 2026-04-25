import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Card, CardMedia, CardContent, Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleGetDetail = (product) => {
    navigate('/product-detail', { state: { product } });
  };

  return (
    <Container maxWidth="lg" className="mt-5">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 5, textAlign: 'center' }}>
          Our Products
        </Typography>
        
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Card sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: 3,
                  transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6
                  }
                }}>
                  <CardMedia
                    component="img"
                    height="250"
                    image={product.image}
                    alt={product.title}
                    sx={{ objectFit: 'contain', p: 2, backgroundColor: '#f5f5f5' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" sx={{ fontWeight: 'bold', color: '#333', minHeight: '50px' }}>
                      {product.title.substring(0, 50)}...
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                      Category: {product.category}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                        ${product.price}
                      </Typography>
                      <Typography variant="body2" sx={{
                        backgroundColor: '#e3f2fd',
                        p: 1,
                        borderRadius: 1,
                        color: '#1976d2',
                        fontWeight: 'bold'
                      }}>
                        ⭐ {product.rating?.rate || 'N/A'}
                      </Typography>
                    </Box>
                  </CardContent>
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ m: 2, mt: 'auto' }}
                    onClick={() => handleGetDetail(product)}
                  >
                    Get Detail
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Container>
  );
}

export default Product;