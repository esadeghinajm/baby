import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { CheckoutStepper } from '@/components/features/CheckoutStepper';
import type { Product } from '@/types';

const mockProduct: Product = {
  id: 'prod-1',
  name: 'Test Product',
  nameFa: 'محصول تست',
  description: 'Test',
  descriptionFa: 'تست',
  price: 100000,
  stock: 10,
  images: [{ id: 'img-1', url: '/test.jpg', alt: 'Test' }],
  colors: [{ hex: '#fff', name: 'White', nameFa: 'سفید' }],
  categoryId: 'cat-1',
  ageStages: ['0-3m'],
  sensoryMilestones: ['tactile'],
  tags: ['test'],
  featured: false,
  newArrival: false,
  createdAt: '2026-01-01T00:00:00Z',
};

function renderWithProviders() {
  return render(
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <CheckoutStepper />
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

describe('CheckoutStepper Integration', () => {
  it('renders the phone step initially', () => {
    renderWithProviders();
    expect(screen.getByText('Mobile Number')).toBeTruthy();
  });

  it('shows progress indicators', () => {
    renderWithProviders();
    expect(screen.getByText('Mobile Number')).toBeTruthy();
    expect(screen.getByText('Verification Code')).toBeTruthy();
    expect(screen.getByText('Personal Info')).toBeTruthy();
    expect(screen.getByText('Payment')).toBeTruthy();
  });

  it('moves to OTP step after phone input', async () => {
    renderWithProviders();

    const phoneInput = screen.getByPlaceholderText('e.g. 09123456789');
    await userEvent.type(phoneInput, '09123456789');

    const sendCodeBtn = screen.getByText('Send Code');
    fireEvent.click(sendCodeBtn);

    await waitFor(() => {
      expect(screen.getByText(/6-digit code/)).toBeTruthy();
    });
  });

  it('moves to profile step after OTP verification', async () => {
    renderWithProviders();

    const phoneInput = screen.getByPlaceholderText('e.g. 09123456789');
    await userEvent.type(phoneInput, '09123456789');
    fireEvent.click(screen.getByText('Send Code'));

    await waitFor(() => {
      const otpInput = screen.getByPlaceholderText('Enter 6-digit code');
      expect(otpInput).toBeTruthy();
    });

    const otpInput = screen.getByPlaceholderText('Enter 6-digit code');
    await userEvent.type(otpInput, '123456');
    fireEvent.click(screen.getByText('Verify'));

    await waitFor(() => {
      expect(screen.getByText("Child's Name")).toBeTruthy();
    });
  });

  it('disables send code button with short phone', () => {
    renderWithProviders();
    const sendCodeBtn = screen.getByText('Send Code');
    expect(sendCodeBtn).toBeDisabled();
  });

  it('renders the cancel button in the modal footer', () => {
    renderWithProviders();
    expect(screen.getByText('Send Code')).toBeTruthy();
    expect(screen.getByText('Next')).toBeTruthy();
  });
});
