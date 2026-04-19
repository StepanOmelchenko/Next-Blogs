import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { Navigation } from './Navigation';

// Мок-данные, соответствующие компоненту
const NAV_ITEMS = [
  { name: 'Главная', path: '/home', exact: true },
  { name: 'О нас', path: '/about', exact: false },
  { name: 'Блог', path: '/blog', exact: false },
];

describe('Navigation Component', () => {
  // Тест 1: Базовый рендеринг
  it('renders navigation component without crashing', () => {
    render(<Navigation />);

    // Проверить, что элемент navigation присутствует
    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
  });

  // Тест 2: Элементы навигации отображаются корректно
  it('renders all navigation items with correct labels and links', () => {
    render(<Navigation />);

    // Проверить каждый элемент навигации
    NAV_ITEMS.forEach((item) => {
      const link = screen.getByRole('link', { name: item.name });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', item.path);
    });
  });

  // Тест 3: Навигация имеет правильное количество элементов
  it('renders exactly 3 navigation links', () => {
    render(<Navigation />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(NAV_ITEMS.length);
  });

  // Тест 4: Элементы навигации имеют правильные CSS-классы
  it('applies correct CSS classes to navigation items', () => {
    render(<Navigation />);

    NAV_ITEMS.forEach((item) => {
      const link = screen.getByRole('link', { name: item.name });

      // Проверить наличие ожидаемых CSS-классов
      expect(link).toHaveClass('text-sm');
      expect(link).toHaveClass('font-medium');
      expect(link).toHaveClass('text-zinc-600');
      expect(link).toHaveClass('transition-colors');
      expect(link).toHaveClass('hover:text-zinc-900');
    });
  });

  // Тест 5: Навигация скрыта на мобильных устройствах (md:flex hidden)
  it('has responsive classes for mobile/desktop', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('hidden');
    expect(nav).toHaveClass('md:flex');
    expect(nav).toHaveClass('items-center');
    expect(nav).toHaveClass('gap-8');
  });

  // Тест 6: Семантическая HTML-структура
  it('has correct semantic HTML structure', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    const links = screen.getAllByRole('link');

    // Проверить, что nav содержит ссылки
    links.forEach((link) => {
      expect(nav).toContainElement(link);
    });
  });

  // Тест 7: Доступность - ссылки имеют доступные имена
  it('has accessible link names', () => {
    render(<Navigation />);

    NAV_ITEMS.forEach((item) => {
      const link = screen.getByRole('link', { name: item.name });
      expect(link).toHaveAccessibleName(item.name);
    });
  });

  // Тест 8: Элементы навигации в правильном порядке
  it('renders navigation items in correct order', () => {
    render(<Navigation />);

    const links = screen.getAllByRole('link');

    // Проверить, что порядок соответствует массиву NAV_ITEMS
    links.forEach((link, index) => {
      expect(link).toHaveTextContent(NAV_ITEMS[index].name);
    });
  });

  // Тест 9: Компонент экспортируется корректно
  it('exports Navigation as a named export', () => {
    expect(typeof Navigation).toBe('function');
  });
});

// Дополнительные интеграционные тесты
describe('Navigation Integration Tests', () => {
  // Тест 10: Взаимодействие с пользователем - состояние при наведении (симулируется проверкой классов)
  it('has hover styles defined', () => {
    render(<Navigation />);

    const firstLink = screen.getByRole('link', { name: NAV_ITEMS[0].name });
    expect(firstLink).toHaveClass('hover:text-zinc-900');
  });

  // Тест 11: Поддержка темной темы для ссылок
  it('supports dark mode with appropriate classes for links', () => {
    render(<Navigation />);

    NAV_ITEMS.forEach((item) => {
      const link = screen.getByRole('link', { name: item.name });
      expect(link).toHaveClass('dark:text-zinc-400');
      expect(link).toHaveClass('dark:hover:text-white');
    });
  });

  // Тест 12: Проверка всех классов навигационного контейнера
  it('has correct navigation container classes', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('hidden');
    expect(nav).toHaveClass('md:flex');
    expect(nav).toHaveClass('items-center');
    expect(nav).toHaveClass('gap-8');
  });
});

// Snapshot-тест (опционально, но полезно для регрессионного тестирования)
describe('Navigation Snapshot', () => {
  it('matches snapshot', () => {
    const { container } = render(<Navigation />);
    expect(container).toMatchSnapshot();
  });
});
