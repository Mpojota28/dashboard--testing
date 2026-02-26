import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductDashboard } from './ProductDashboard';

describe('ProductDashboard', () => {
  test('renders a list of product cards', () => {
    render(<ProductDashboard />);

    const grid = screen.getByTestId('product-grid');
    expect(grid).toBeInTheDocument();

    const productCards = screen.getAllByTestId('product-card');
    expect(productCards.length).toBeGreaterThan(0);
  });

  test('filters products by availability when toggled', async () => {
    const user = userEvent.setup();
    render(<ProductDashboard />);

    const toggle = screen.getByRole('checkbox', {
      name: /only show available/i,
    });

    const initialCards = screen.getAllByTestId('product-card');
    expect(initialCards.length).toBeGreaterThan(0);

    await user.click(toggle);

    const filteredCards = screen.getAllByTestId('product-card');
    expect(filteredCards.length).toBeLessThan(initialCards.length);
  });
});

