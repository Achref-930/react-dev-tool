import { render, screen } from '@testing-library/react';
import App from './App';

test('renders React Debugging Sample title', () => {
  render(<App />);
  expect(screen.getByText(/React Debugging Sample/i)).toBeInTheDocument();
});
