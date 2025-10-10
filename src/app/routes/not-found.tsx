import { Link } from 'react-router-dom';

export function Component() {
  return (
    <div className="container-narrow py-20">
      <h1 className="text-3xl font-bold">404 — Page not found</h1>
      <p className="mt-2 text-gray-700">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn btn-primary mt-6">Go home</Link>
    </div>
  );
}

export const meta = () => [{ title: 'Not found — Your Name' }];
