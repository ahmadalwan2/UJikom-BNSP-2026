import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

describe('AdminSidebar Component', () => {
  it('should render the Lumira logo with restricted width to prevent it from being too big', () => {
    render(
      <BrowserRouter>
        <AdminSidebar />
      </BrowserRouter>
    );
    
    const logo = screen.getByAltText('Lumira Logo');
    expect(logo).toBeInTheDocument();
    
    // We expect the logo to have inline style to restrict its size
    expect(logo).toHaveStyle({ maxWidth: '120px' });
  });
});
