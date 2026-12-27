import { useState, useEffect } from 'react'
import logoImage from '../assets/Logo.png'

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Meet Us', href: '/#meet-us' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Publication', href: '/publication' },
  { label: 'Contact', href: '/#contact' },
]

function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <header
        className={`fixed top-0 z-50 w-full pt-2 pb-1 transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#F4F2EB] backdrop-blur-[12px] shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-2 lg:px-8">
          <a href="/#top" className="flex items-center gap-3">
            <img
              src={logoImage}
              alt="Vidia logo"
              className="h-11 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            className={`hidden items-center gap-8 text-sm font-medium transition-colors duration-300 md:flex ${
              isScrolled ? 'text-slate-950' : 'text-slate-100'
            }`}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`transition duration-300 ${
                  isScrolled
                    ? 'hover:text-brand-navy'
                    : 'hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 ml-4"
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-6 transition-all duration-300 ${
                mobileMenuOpen ? 'translate-y-2 rotate-45' : ''
              } ${isScrolled || mobileMenuOpen ? 'bg-slate-950' : 'bg-slate-100'}`}
            />
            <span
              className={`h-0.5 w-6 transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : ''
              } ${isScrolled || mobileMenuOpen ? 'bg-slate-950' : 'bg-slate-100'}`}
            />
            <span
              className={`h-0.5 w-6 transition-all duration-300 ${
                mobileMenuOpen ? '-translate-y-2 -rotate-45' : ''
              } ${isScrolled || mobileMenuOpen ? 'bg-slate-950' : 'bg-slate-100'}`}
            />
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <nav
          className={`md:hidden overflow-hidden transition-all duration-300 px-6 py-1 ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          } ${
            isScrolled || mobileMenuOpen
              ? 'bg-[#F4F2EB]'
              : 'bg-slate-950/80'
          }`}
        >
          <div className="space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className={`block text-sm font-medium transition duration-300 ${
                  isScrolled || mobileMenuOpen
                    ? 'text-slate-950 hover:text-brand-navy'
                    : 'text-slate-100 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="border-t border-brand-gold/20 bg-slate-950 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-semibold text-white">Vidia</p>
            <p>Professional education, training, coaching, and publishing services.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
