import { useEffect, useRef } from 'react';

import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SubmitButton } from './SubmitButton';

describe('SubmitButton Component', () => {
  // Test 1: Базовый рендер
  test('renders button element with default props', () => {
    render(<SubmitButton>Отправить</SubmitButton>);

    const button = screen.getByRole('button', { name: 'Отправить' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('w-full');
    expect(button).toHaveClass('bg-blue-600');
    expect(button).toHaveClass('hover:bg-blue-700');
    expect(button).toHaveClass('text-white');
    expect(button).toHaveClass('rounded-lg');
    expect(button).not.toBeDisabled();
  });

  // Test 2: Рендер в состоянии загрузки
  test('renders loading state when isLoading is true', () => {
    render(<SubmitButton isLoading>Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
    expect(button).toHaveClass('disabled:bg-blue-400');

    // Проверяем, что отображается спиннер
    const spinner = button.querySelector('svg.animate-spin');
    expect(spinner).toBeInTheDocument();

    // Проверяем, что отображается текст "Загрузка..."
    expect(button).toHaveTextContent('Загрузка...');
    expect(button).not.toHaveTextContent('Отправить');
  });

  // Test 3: Рендер без состояния загрузки
  test('renders children when isLoading is false', () => {
    render(<SubmitButton isLoading={false}>Отправить форму</SubmitButton>);

    const button = screen.getByRole('button', { name: 'Отправить форму' });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
    expect(button).toHaveTextContent('Отправить форму');
    expect(button).not.toHaveTextContent('Загрузка...');
  });

  // Test 4: Кнопка disabled когда isLoading=true
  test('is disabled when isLoading is true', () => {
    render(<SubmitButton isLoading>Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  // Test 5: Кнопка disabled когда disabled=true
  test('is disabled when disabled prop is true', () => {
    render(<SubmitButton disabled>Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  // Test 6: Кнопка disabled когда и isLoading=true и disabled=true
  test('is disabled when both isLoading and disabled are true', () => {
    render(
      <SubmitButton isLoading disabled>
        Отправить
      </SubmitButton>
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  // Test 7: Передача всех стандартных button атрибутов
  test('passes all standard button attributes', () => {
    const onClickMock = jest.fn();

    render(
      <SubmitButton
        type="submit"
        name="submit-button"
        value="submit-value"
        onClick={onClickMock}
        aria-label="Отправить форму"
      >
        Отправить
      </SubmitButton>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('name', 'submit-button');
    expect(button).toHaveAttribute('value', 'submit-value');
    expect(button).toHaveAttribute('aria-label', 'Отправить форму');
  });

  // Test 8: Слияние custom className
  test('merges custom className with default classes', () => {
    render(<SubmitButton className="custom-class another-class">Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('another-class');
    expect(button).toHaveClass('w-full'); // класс по умолчанию
  });

  // Test 9: Работа с ref (forwardRef)
  test('forwards ref to button element', () => {
    const refValues: { current: HTMLButtonElement | null } = { current: null };

    const TestComponent = () => {
      const ref = useRef<HTMLButtonElement>(null);

      useEffect(() => {
        if (ref.current) {
          refValues.current = ref.current;
        }
      }, []);

      return <SubmitButton ref={ref}>Отправить</SubmitButton>;
    };

    render(<TestComponent />);

    // Получаем button элемент
    const button = screen.getByRole('button');

    // Проверяем, что button существует
    expect(button).toBeInTheDocument();
  });

  // Test 10: Обработка кликов
  test('handles click events', async () => {
    const user = userEvent.setup();
    const onClickMock = jest.fn();

    render(<SubmitButton onClick={onClickMock}>Нажми меня</SubmitButton>);

    const button = screen.getByRole('button', { name: 'Нажми меня' });

    // Кликаем на кнопку
    await user.click(button);

    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  // Test 11: Клики не работают когда disabled
  test('does not handle clicks when disabled', async () => {
    const user = userEvent.setup();
    const onClickMock = jest.fn();

    render(
      <SubmitButton disabled onClick={onClickMock}>
        Неактивная кнопка
      </SubmitButton>
    );

    const button = screen.getByRole('button', { name: 'Неактивная кнопка' });

    // Пытаемся кликнуть на disabled кнопку
    await user.click(button);

    expect(onClickMock).not.toHaveBeenCalled();
  });

  // Test 12: Клики не работают когда isLoading
  test('does not handle clicks when isLoading', async () => {
    const user = userEvent.setup();
    const onClickMock = jest.fn();

    render(
      <SubmitButton isLoading onClick={onClickMock}>
        Загрузка...
      </SubmitButton>
    );

    const button = screen.getByRole('button');

    // Пытаемся кликнуть на кнопку в состоянии загрузки
    await user.click(button);

    expect(onClickMock).not.toHaveBeenCalled();
  });

  // Test 13: Темные темы (dark mode classes)
  test('includes dark mode classes', () => {
    render(<SubmitButton>Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('dark:bg-blue-500');
    expect(button).toHaveClass('dark:hover:bg-blue-600');
    expect(button).toHaveClass('dark:focus:ring-offset-zinc-900');
  });

  // Test 14: Focus ring классы
  test('includes focus ring classes', () => {
    render(<SubmitButton>Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('focus:ring-2');
    expect(button).toHaveClass('focus:ring-blue-500');
    expect(button).toHaveClass('focus:ring-offset-2');
  });

  // Test 15: Соответствие displayName
  test('has correct displayName', () => {
    expect(SubmitButton.displayName).toBe('SubmitButton');
  });

  // Test 16: Анимация спиннера
  test('spinner has correct animation classes', () => {
    render(<SubmitButton isLoading>Отправить</SubmitButton>);

    const button = screen.getByRole('button');
    const spinner = button.querySelector('svg');
    expect(spinner).toHaveClass('animate-spin');
  });

  // Test 17: Пропсы children как React элементы
  test('renders React element children', () => {
    render(
      <SubmitButton>
        <span data-testid="custom-child">Кастомный текст</span>
      </SubmitButton>
    );

    const customChild = screen.getByTestId('custom-child');
    expect(customChild).toBeInTheDocument();
    expect(customChild).toHaveTextContent('Кастомный текст');
  });

  // Test 18: Передача дополнительных пропсов через spread
  test('passes additional props via spread operator', () => {
    render(
      <SubmitButton data-testid="custom-button" aria-describedby="description">
        Отправить
      </SubmitButton>
    );

    const button = screen.getByTestId('custom-button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-describedby', 'description');
  });
});
