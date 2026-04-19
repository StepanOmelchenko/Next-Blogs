import Link from 'next/link';

export function LoginBtn() {
  return (
    <Link
      href="/login"
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block text-center"
    >
      Войти
    </Link>
  );
}
