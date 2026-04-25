import React from 'react';
import { Container, Typography, Box, Paper, Grid, Button, Rating } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { IoArrowBack } from 'react-icons/io5';

function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  if (!product) {
    return (
      <Container maxWidth="lg" className="mt-5">
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h5" color="error">Product not found</Typography>
          <Button variant="contained" color="primary" sx={{ mt: 3 }} onClick={() => navigate('/product')}>
            Back to Products
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className="mt-5">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Button
          startIcon={<IoArrowBack />}
          variant="outlined"
          color="primary"
          sx={{ mb: 3 }}
          onClick={() => navigate('/product')}
        >
          Back to Products
        </Button>

        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 4, textAlign: 'center' }}>
          Product Details
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3, backgroundColor: '#f9f9f9', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
              <Box
                component="img"
                src={product.image}
                alt={product.title}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '400px',
                  objectFit: 'contain'
                }}
              />
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
                {product.title}
              </Typography>

              <Box sx={{ mb: 3, pb: 2, borderBottom: '2px solid #e0e0e0' }}>
                <Typography variant="body1" sx={{ color: '#666', mb: 2, lineHeight: 1.8 }}>
                  {product.description}
                </Typography>
              </Box>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, backgroundColor: '#e3f2fd' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>Category</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                      {product.category}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, backgroundColor: '#f3e5f5' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>Price</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#7b1fa2' }}>
                      ${product.price}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              <Box sx={{ mb: 3, p: 2, backgroundColor: '#e8f5e9', borderRadius: 1 }}>
                <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>Rating</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Rating value={product.rating?.rate || 0} readOnly precision={0.5} />
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#388e3c' }}>
                    {product.rating?.rate || 'N/A'} / 5 ({product.rating?.count || 0} reviews)
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                sx={{ py: 2, fontWeight: 'bold' }}
              >
                Add to Cart
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default ProductDetail;