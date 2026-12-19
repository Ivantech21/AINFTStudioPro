// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AINFTStudioPro title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AINFTStudioPro/i);
    expect(titleElement).toBeInTheDocument();
});
