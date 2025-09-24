'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MegaMenu } from './mega-menu';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navbarRef = useRef<HTMLDivElement>(null);

  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setMegaMenuOpen(true);
  };

  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (megaMenuTimeoutRef.current) {
        clearTimeout(megaMenuTimeoutRef.current);
      }
    };
  }, []);

  return (
    <nav
      ref={navbarRef}
      className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800"
      onMouseLeave={handleMegaMenuLeave}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              Axiomaprint
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div
              className="relative"
              onMouseEnter={handleMegaMenuEnter}
            >
              <button
                className={cn(
                  "flex items-center space-x-1 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium",
                  megaMenuOpen && "text-blue-600 dark:text-blue-400"
                )}
              >
                <span>Funcionalidades</span>
                <ChevronDown className={cn(
                  "w-4 h-4 transition-transform",
                  megaMenuOpen && "rotate-180"
                )} />
              </button>
            </div>
            <Link
              href="/autonomos"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
            >
              Autónomos
            </Link>
            <Link
              href="/empresa"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
            >
              Empresas
            </Link>
            <Link
              href="/precios"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
            >
              Precios
            </Link>
            <Link
              href="/help"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
            >
              Ayuda
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:text-blue-400 dark:hover:bg-blue-900/20">
              <Link href="/portal/login">Iniciar sesión</Link>
            </Button>
            <Button variant="outline" asChild className="border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400">
              <Link href="/contacto">Ver demo</Link>
            </Button>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/portal/register">Probar gratis</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            'md:hidden transition-all duration-200 ease-in-out',
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          )}
        >
          <div className="py-4 space-y-2">
            <Link
              href="/funciones"
              className="block px-3 py-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Funcionalidades
            </Link>
            <Link
              href="/autonomos"
              className="block px-3 py-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Autónomos
            </Link>
            <Link
              href="/empresa"
              className="block px-3 py-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Empresas
            </Link>
            <Link
              href="/precios"
              className="block px-3 py-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Precios
            </Link>
            <Link
              href="/help"
              className="block px-3 py-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Ayuda
            </Link>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
              <Button variant="ghost" className="w-full hover:text-blue-600 hover:bg-blue-50 dark:hover:text-blue-400 dark:hover:bg-blue-900/20" asChild>
                <Link href="/portal/login">Iniciar sesión</Link>
              </Button>
              <Button variant="outline" className="w-full border-blue-600 text-blue-600" asChild>
                <Link href="/contacto">Ver demo</Link>
              </Button>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/portal/register">Probar gratis</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mega Menu */}
      <div onMouseEnter={handleMegaMenuEnter}>
        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={() => setMegaMenuOpen(false)}
        />
      </div>

      {/* Overlay */}
      {megaMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setMegaMenuOpen(false)}
        />
      )}
    </nav>
  );
}