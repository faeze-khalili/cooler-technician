// src/components/__tests__/ButtonCom.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import ButtonCom from './ButtonCom';

test('renders button with correct label and handles click', () => {
  const handleClick = jest.fn();
  render(<ButtonCom label="Click Me" onClick={handleClick} />);
  
  const buttonElement = screen.getByText(/Click Me/i);
  expect(buttonElement).toBeInTheDocument();
  
  fireEvent.click(buttonElement);
  expect(handleClick).toHaveBeenCalledTimes(1);
});
