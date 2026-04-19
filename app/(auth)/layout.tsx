import { CenteredLayout } from '@/shared/ui';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <CenteredLayout>{children}</CenteredLayout>;
}
