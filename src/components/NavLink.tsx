import { tw } from "../lib/twClasses";
import type React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { Route } from '../lib/types';

export default function NavLink({ to, children, className, onNavigate, ...props }: {
  to: Route;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) {
  const { navigate } = usePortfolio();
  return <a href={to} className={tw(className)} {...props} onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate?.();
    navigate(to);
  }}>{children}</a>;
}
