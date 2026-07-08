import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LanguageProvider } from '@/context/LanguageContext';
import { useLanguage } from '@/hooks/useLanguage';

function TestComponent() {
  const { language, setLanguage, t, dir } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="dir">{dir}</span>
      <span data-testid="translated">{t('nav.home')}</span>
      <button data-testid="toggle" onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}>
        Toggle
      </button>
    </div>
  );
}

function renderWithProvider() {
  return render(
    <LanguageProvider>
      <TestComponent />
    </LanguageProvider>
  );
}

describe('LanguageSwitcher Integration', () => {
  it('defaults to English', () => {
    renderWithProvider();
    expect(screen.getByTestId('lang').textContent).toBe('en');
    expect(screen.getByTestId('dir').textContent).toBe('ltr');
  });

  it('translates keys in English', () => {
    renderWithProvider();
    expect(screen.getByTestId('translated').textContent).toBe('Home');
  });

  it('switches to Persian on toggle', async () => {
    renderWithProvider();

    fireEvent.click(screen.getByTestId('toggle'));

    await waitFor(() => {
      expect(screen.getByTestId('lang').textContent).toBe('fa');
      expect(screen.getByTestId('dir').textContent).toBe('rtl');
    });
  });

  it('returns Persian translation', async () => {
    renderWithProvider();

    fireEvent.click(screen.getByTestId('toggle'));

    await waitFor(() => {
      const translated = screen.getByTestId('translated').textContent;
      expect(translated).toBeTruthy();
      expect(typeof translated).toBe('string');
    });
  });

  it('toggles back to English', async () => {
    renderWithProvider();

    fireEvent.click(screen.getByTestId('toggle'));
    await waitFor(() => expect(screen.getByTestId('lang').textContent).toBe('fa'));

    fireEvent.click(screen.getByTestId('toggle'));
    await waitFor(() => {
      expect(screen.getByTestId('lang').textContent).toBe('en');
      expect(screen.getByTestId('translated').textContent).toBe('Home');
    });
  });
});
