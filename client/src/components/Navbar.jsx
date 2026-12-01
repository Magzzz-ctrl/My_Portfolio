import { useState } from 'react';
import { Menu, X, Sparkles, FileText } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ ownerName, onOpenSmiley, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FAFAFA]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/profile.jpg"
            alt={ownerName || 'Nagesha H'}
            className="h-8 w-8 rounded-full border border-[#E5E7EB] object-cover object-top"
          />
          <span className="text-sm font-semibold tracking-tight text-[#111827]">
            {ownerName || 'Nagesha H'}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-[#111827]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] transition hover:border-gray-300 hover:bg-gray-50"
          >
            <FileText className="h-3.5 w-3.5 text-[#4F46E5]" />
            Resume
          </button>
          <button
            type="button"
            onClick={onOpenSmiley}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#4338CA]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Ask AI
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] bg-white p-2 text-[#111827] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#111827]"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 rounded-lg border border-[#E5E7EB] bg-white py-2 text-xs font-medium text-[#111827]"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSmiley();
                }}
                className="flex-1 rounded-lg bg-[#4F46E5] py-2 text-xs font-semibold text-white"
              >
                Ask AI
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
