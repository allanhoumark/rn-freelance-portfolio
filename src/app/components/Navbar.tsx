import { Link, NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-100">
      <nav aria-label="Primary" className="container-narrow flex h-14 items-center justify-between">
        <Link to="/" className="font-bold tracking-tight">
          Freelance React Native Developer — Your Name
        </Link>
        <div className="hidden sm:flex items-center gap-6">
          <a href="/#services" className="text-sm text-gray-700 hover:text-gray-900">Services</a>
          <a href="/#portfolio" className="text-sm text-gray-700 hover:text-gray-900">Work</a>
          <a href="/#testimonials" className="text-sm text-gray-700 hover:text-gray-900">Testimonials</a>
          <NavLink to="/about" className="text-sm text-gray-700 hover:text-gray-900">About</NavLink>
          <NavLink to="/contact" className="btn btn-primary text-sm">Hire me</NavLink>
        </div>
      </nav>
    </header>
  );
}
