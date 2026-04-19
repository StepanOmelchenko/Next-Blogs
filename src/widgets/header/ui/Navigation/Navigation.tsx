import { navItems } from '@/src/shared/config';
import { NavLink } from '@/src/shared/ui';

export function Navigation() {
  return (
    <nav className="hidden md:flex items-center gap-8">
      {navItems.map((item) => (
        <NavLink key={item.name} href={item.path} exact={item.exact}>
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
}
