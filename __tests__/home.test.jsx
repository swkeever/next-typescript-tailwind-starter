import { render, screen } from '@testing-library/react';
import Home from '../pages/index';

test('renders the starter layout', () => {
  render(<Home />);
  expect(screen.getByRole('banner')).toHaveTextContent('Header');
  expect(screen.getByRole('main')).toHaveTextContent('Main');
  expect(screen.getByRole('contentinfo')).toHaveTextContent('Footer');
});
