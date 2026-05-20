import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Home', path: '/' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Machine Learning', path: '/machine-learning' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' }
];

const Navbar = () => (
  <motion.header
    initial={{ opacity: 0, y: -16 }}
    animate={{ opacity: 1, y: 0 }}
    className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/90 backdrop-blur"
  >
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
      <Link to="/" className="text-lg font-semibold tracking-wide text-sky-300">
        StockVision AI
      </Link>
      <nav className="hidden items-center gap-6 md:flex">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `text-sm font-medium transition hover:text-sky-300 ${isActive ? 'text-sky-300' : 'text-slate-300'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </div>
  </motion.header>
);

export default Navbar;
