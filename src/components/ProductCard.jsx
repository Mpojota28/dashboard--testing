import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

export function ProductCard({ product }) {
  const { name, price, available } = product;

  return (
    <Card data-testid="product-card">
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          {name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          ${price.toFixed(2)}
        </Typography>
        <Chip
          label={available ? 'In Stock' : 'Out of Stock'}
          color={available ? 'success' : 'default'}
          size="small"
          sx={{ mt: 1 }}
        />
      </CardContent>
    </Card>
  );
}

