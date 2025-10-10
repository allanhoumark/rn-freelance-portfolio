export function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <div className="container-narrow py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="[REPLACE_WITH_LINKS]" className="hover:text-gray-900" aria-label="GitHub">GitHub</a>
          <a href="[REPLACE_WITH_LINKS]" className="hover:text-gray-900" aria-label="LinkedIn">LinkedIn</a>
          <a href="[REPLACE_WITH_LINKS]" className="hover:text-gray-900" aria-label="X">X</a>
        </div>
      </div>
    </footer>
  );
}
