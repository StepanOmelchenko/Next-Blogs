import { StoreProvider } from '@/src/app/providers/store-provider';

export function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <StoreProvider>{children}</StoreProvider>;
}
