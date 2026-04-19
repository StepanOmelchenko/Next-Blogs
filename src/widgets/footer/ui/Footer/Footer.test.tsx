import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { Footer } from './Footer';

describe('Footer Component', () => {
  // Тест 1: Базовый рендеринг
  it('renders footer component without crashing', () => {
    render(<Footer />);

    // Проверить, что элемент footer присутствует
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
  });

  // Тест 2: Логотип и название отображаются
  it('renders logo and app name', () => {
    render(<Footer />);

    const logo = screen.getByText('N');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveClass('text-white');

    const appName = screen.getByText('NextApp');
    expect(appName).toBeInTheDocument();
    expect(appName).toHaveClass('font-semibold');
  });

  // Тест 3: Текст о технологиях отображается
  it('renders technology description', () => {
    render(<Footer />);

    const description = screen.getByText('Built with Next.js 15 and Tailwind CSS');
    expect(description).toBeInTheDocument();
    expect(description).toHaveClass('text-sm');
  });

  // Тест 4: Копирайт отображается
  it('renders copyright text', () => {
    render(<Footer />);

    const copyright = screen.getByText('© 2026 NextApp. All rights reserved.');
    expect(copyright).toBeInTheDocument();
    expect(copyright).toHaveClass('text-sm');
  });

  // Тест 5: Футер имеет правильные CSS-классы
  it('applies correct CSS classes to footer container', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass('border-t');
    expect(footer).toHaveClass('bg-zinc-50');
    expect(footer).toHaveClass('py-8');
    expect(footer).toHaveClass('dark:bg-black');
  });

  // Тест 6: Поддержка темной темы
  it('supports dark mode with appropriate classes', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass('dark:border-zinc-800');
    expect(footer).toHaveClass('dark:bg-black');

    const appName = screen.getByText('NextApp');
    expect(appName).toHaveClass('dark:text-white');

    const description = screen.getByText('Built with Next.js 15 and Tailwind CSS');
    expect(description).toHaveClass('dark:text-zinc-400');
  });

  // Тест 7: Адаптивные классы присутствуют
  it('has responsive layout classes', () => {
    render(<Footer />);

    const container = screen.getByRole('contentinfo').querySelector('.mx-auto');
    expect(container).toBeInTheDocument();

    const flexContainer = screen.getByRole('contentinfo').querySelector('.flex-col');
    expect(flexContainer).toBeInTheDocument();
  });

  // Тест 8: Компонент экспортируется корректно
  it('exports Footer as a named export', () => {
    expect(typeof Footer).toBe('function');
  });
});

// Snapshot-тест
describe('Footer Snapshot', () => {
  it('matches snapshot', () => {
    const { container } = render(<Footer />);
    expect(container).toMatchSnapshot();
  });
});
