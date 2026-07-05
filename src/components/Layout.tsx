import { Menu, X } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { contactLinks, navItems } from '../data/site';

export function Layout({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-stone-50/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <NavLink to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-11 w-11 place-items-center rounded-md bg-slate-900 text-sm font-semibold text-white shadow-sm">PB</span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-wide text-slate-950">Philip Burgess</span>
              <span className="block text-xs uppercase tracking-[0.16em] text-teal-700">UX Research Leadership</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-white hover:text-slate-950'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md border border-slate-300 bg-white text-slate-900 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-slate-200 bg-white px-5 py-3 lg:hidden" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-3 text-sm font-medium ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <p className="text-lg font-semibold">Philip Burgess</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Senior UX Research Leader helping teams connect customer insight, product strategy, and measurable outcomes.
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-300">Connect</p>
            <div className="mt-4 flex flex-wrap gap-4 md:justify-end">
              {contactLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
