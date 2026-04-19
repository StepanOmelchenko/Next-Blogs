import { usePathname } from 'next/navigation';

import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { NavLink } from './NavLink';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

describe('NavLink Component', () => {
  const mockUsePathname = usePathname as jest.Mock;

  afterEach(() => {
    jest.clearAllMocks();
  });

  // Test 1: Базовый рендер
  test('renders link with correct href and text', () => {
    mockUsePathname.mockReturnValue('/');

    render(<NavLink href="/test">Test Link</NavLink>);

    const link = screen.getByRole('link', { name: 'Test Link' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/test');
  });

  // Test 2: Активное состояние - точное совпадение стилей
  test('applies active classes when pathname matches exactly', () => {
    mockUsePathname.mockReturnValue('/about');

    render(
      <NavLink href="/about" exact>
        About
      </NavLink>
    );

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('text-blue-600');
    expect(link).not.toHaveClass('text-zinc-600');
  });

  // Test 3: Активное состояние - частичное совпадение (без exact)
  test('applies active classes when pathname starts with href', () => {
    mockUsePathname.mockReturnValue('/about/team');

    render(<NavLink href="/about">About</NavLink>);

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('text-blue-600');
  });

  // Test 4: Неактивное состояние
  test('applies inactive classes when pathname does not match', () => {
    mockUsePathname.mockReturnValue('/blog');

    render(<NavLink href="/about">About</NavLink>);

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('text-zinc-600');
    expect(link).toHaveClass('hover:text-zinc-900');
    expect(link).not.toHaveClass('text-blue-600');
  });

  // Test 5: Логика активной главной страницы (точное совпадение с "/")
  test('home page is active only when pathname is exactly "/"', () => {
    mockUsePathname.mockReturnValue('/');

    render(
      <NavLink href="/" exact>
        Home
      </NavLink>
    );

    const link = screen.getByRole('link', { name: 'Home' });
    expect(link).toHaveClass('text-blue-600');
  });

  // Test 6: Главная страница неактивна на других страницах
  test('home page is inactive when pathname is not "/"', () => {
    mockUsePathname.mockReturnValue('/about');

    render(
      <NavLink href="/" exact>
        Home
      </NavLink>
    );

    const link = screen.getByRole('link', { name: 'Home' });
    expect(link).toHaveClass('text-zinc-600');
    expect(link).not.toHaveClass('text-blue-600');
  });

  // Test 7: Пользовательские классы - неактивное состояние
  test('merges custom class names correctly for inactive state', () => {
    mockUsePathname.mockReturnValue('/');

    render(
      <NavLink
        href="/test"
        className="custom-class"
        activeClassName="custom-active"
        inactiveClassName="custom-inactive"
      >
        Test
      </NavLink>
    );

    const link = screen.getByRole('link', { name: 'Test' });
    expect(link).toHaveClass('custom-class');
    expect(link).toHaveClass('custom-inactive');
    expect(link).not.toHaveClass('custom-active');
    expect(link).toHaveClass('text-sm');
    expect(link).toHaveClass('font-medium');
  });

  // Test 8: Пользовательские классы - активное состояние
  test('merges custom class names correctly for active state', () => {
    mockUsePathname.mockReturnValue('/test');

    render(
      <NavLink
        href="/test"
        className="custom-class"
        activeClassName="custom-active"
        inactiveClassName="custom-inactive"
      >
        Test
      </NavLink>
    );

    const link = screen.getByRole('link', { name: 'Test' });
    expect(link).toHaveClass('custom-class');
    expect(link).toHaveClass('custom-active');
    expect(link).not.toHaveClass('custom-inactive');
    expect(link).toHaveClass('text-sm');
    expect(link).toHaveClass('font-medium');
  });

  // Test 9: Классы темной темы
  test('includes dark mode classes', () => {
    mockUsePathname.mockReturnValue('/blog');

    render(<NavLink href="/about">About</NavLink>);

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('dark:text-zinc-400');
    expect(link).toHaveClass('dark:hover:text-white');
  });

  // Test 10: Активное состояние с темной темой
  test('includes dark mode classes for active state', () => {
    mockUsePathname.mockReturnValue('/about');

    render(<NavLink href="/about">About</NavLink>);

    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('dark:text-blue-400');
  });

  // Test 11: Базовые классы всегда присутствуют
  test('always includes base classes', () => {
    mockUsePathname.mockReturnValue('/');

    render(<NavLink href="/test">Test</NavLink>);

    const link = screen.getByRole('link', { name: 'Test' });
    expect(link).toHaveClass('text-sm');
    expect(link).toHaveClass('font-medium');
    expect(link).toHaveClass('transition-colors');
  });
});
