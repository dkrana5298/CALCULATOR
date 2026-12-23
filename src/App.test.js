import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows zero initially and after clearing', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('0');

  fireEvent.click(screen.getByRole('button', { name: 'AC' }));

  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('0');

  fireEvent.click(screen.getByRole('button', { name: '7' }));

  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('7');

  fireEvent.click(screen.getByRole('button', { name: 1 }));
  
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('1');

});
