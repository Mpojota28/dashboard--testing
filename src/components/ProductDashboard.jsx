import { useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';

import { products as allProducts } from '../data/products';
import { ProductCard } from './ProductCard';
import styles from './ProductDashboard.module.css';

export function ProductDashboard() {
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  const filteredProducts = showOnlyAvailable
    ? allProducts.filter((p) => p.available)
    : allProducts;

  const handleToggle = (event) => {
    setShowOnlyAvailable(event.target.checked);
  };

  return (
    <Container maxWidth="md" className={styles.container}>
      <>
        <div className={styles.header}>
          <Typography variant="h4" component="h1">
            Product Dashboard
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={showOnlyAvailable}
                onChange={handleToggle}
                inputProps={{ 'aria-label': 'Show only available products' }}
              />
            }
            label="Only show available"
          />
        </div>
      </>

      {filteredProducts.length === 0 ? (
        <Paper elevation={0} className={styles.emptyState} data-testid="empty-state">
          <Typography variant="h6" component="p">
            No products available.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try changing your filters to see more products.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={2} className={styles.grid} data-testid="product-grid">
          {filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

