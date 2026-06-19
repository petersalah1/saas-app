'use client';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavItems = () => {
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Companions', href: '/companions' },
    { label: 'My journey', href: '/my-journey' },
  ];
  const pathName = usePathname()
  return (
    <>
      <div className="flex items-center gap-8">
        {navItems.map(({ label, href }) => (
          <Link href={href} key={label} className={cn(pathName == href && 'text-primary font-semibold')}>{label}</Link>
        ))}
      </div>
    </>
  );
};

export default NavItems;
