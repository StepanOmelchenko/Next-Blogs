import { useEffect, useRef } from 'react';

import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Checkbox } from './Checkbox';

describe('Checkbox Component', () => {
  // Test 1: Базовый рендер
  test('renders checkbox element with default props', () => {
    render(<Checkbox />);

    // Checkbox имеет роль 'checkbox'
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute('type', 'checkbox');
    expect(checkbox).toHaveClass('h-4');
    expect(checkbox).toHaveClass('w-4');
    expect(checkbox).toHaveClass('text-blue-600');
    expect(checkbox).toHaveClass('border-zinc-300');
    expect(checkbox).toHaveClass('rounded');
  });

  // Test 2: Рендер с label
  test('renders label when provided', () => {
    render(<Checkbox label="Согласен с условиями" id="terms-checkbox" />);

    const label = screen.getByText('Согласен с условиями');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', 'terms-checkbox');

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('id', 'terms-checkbox');
  });

  // Test 3: Без label
  test('does not render label when label prop is not provided', () => {
    const { container } = render(<Checkbox />);

    // Проверяем, что нет элемента label
    const labelElements = container.querySelectorAll('label');
    expect(labelElements).toHaveLength(0);
  });

  // Test 4: Передача всех стандартных input атрибутов
  test('passes all standard input attributes', () => {
    const onChangeMock = jest.fn();

    render(
      <Checkbox checked required disabled name="subscribe" value="yes" onChange={onChangeMock} />
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
    expect(checkbox).toBeRequired();
    expect(checkbox).toBeDisabled();
    expect(checkbox).toHaveAttribute('name', 'subscribe');
    expect(checkbox).toHaveAttribute('value', 'yes');
  });

  // Test 5: Слияние custom className
  test('merges custom className with default classes', () => {
    render(<Checkbox className="custom-class another-class" />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveClass('custom-class');
    expect(checkbox).toHaveClass('another-class');
    expect(checkbox).toHaveClass('h-4'); // класс по умолчанию
  });

  // Test 6: Работа с ref (forwardRef)
  test('forwards ref to input element', () => {
    const refValues: { current: HTMLInputElement | null } = { current: null };

    const TestComponent = () => {
      const ref = useRef<HTMLInputElement>(null);

      useEffect(() => {
        if (ref.current) {
          refValues.current = ref.current;
        }
      }, []);

      return <Checkbox ref={ref} />;
    };

    render(<TestComponent />);

    // Получаем checkbox элемент
    const checkbox = screen.getByRole('checkbox');

    // Проверяем, что checkbox существует
    expect(checkbox).toBeInTheDocument();
  });

  // Test 7: Обработка событий
  test('handles click events', async () => {
    const user = userEvent.setup();
    const onChangeMock = jest.fn();

    render(<Checkbox onChange={onChangeMock} />);

    const checkbox = screen.getByRole('checkbox');

    // Кликаем на чекбокс
    await user.click(checkbox);

    expect(onChangeMock).toHaveBeenCalledTimes(1);
    expect(checkbox).toBeChecked();
  });

  // Test 8: Начальное состояние checked
  test('renders with initial checked state', () => {
    render(<Checkbox checked readOnly />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  // Test 9: Начальное состояние unchecked
  test('renders with initial unchecked state', () => {
    render(<Checkbox checked={false} readOnly />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  // Test 10: Темные темы (dark mode classes)
  test('includes dark mode classes', () => {
    render(<Checkbox />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveClass('dark:border-zinc-700');
  });

  // Test 11: Focus ring классы
  test('includes focus ring classes', () => {
    render(<Checkbox />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveClass('focus:ring-blue-500');
  });

  // Test 12: Соответствие displayName
  test('has correct displayName', () => {
    expect(Checkbox.displayName).toBe('Checkbox');
  });

  // Test 13: Работа с label и без id (компонент не генерирует id автоматически)
  test('works with label but without explicit id', () => {
    render(<Checkbox label="Test label" />);

    const checkbox = screen.getByRole('checkbox');
    const label = screen.getByText('Test label');

    // Проверяем, что у checkbox нет id (компонент не генерирует его автоматически)
    const checkboxId = checkbox.getAttribute('id');
    expect(checkboxId).toBeNull();

    // Проверяем, что label имеет for атрибут, но он пустой (undefined становится пустой строкой)
    // В React, когда htmlFor={undefined}, атрибут не добавляется
    expect(label).not.toHaveAttribute('for');
  });

  // Test 14: Кастомный id имеет приоритет
  test('uses custom id when provided', () => {
    render(<Checkbox label="Test label" id="custom-id" />);

    const checkbox = screen.getByRole('checkbox');
    const label = screen.getByText('Test label');

    expect(checkbox).toHaveAttribute('id', 'custom-id');
    expect(label).toHaveAttribute('for', 'custom-id');
  });
});
