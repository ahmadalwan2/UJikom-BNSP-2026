import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Footer from './Footer';

describe('Footer Component', () => {
  it('renders Lumira logo and description', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    const lumiraElements = screen.getAllByText(/LUMIRA/i);
    expect(lumiraElements.length).toBeGreaterThan(0);
    expect(screen.getByText(/Mendefinisikan ulang cara Anda/i)).toBeInTheDocument();
  });
});
