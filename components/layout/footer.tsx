import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Axiomaprint</h3>
            <p className="text-sm mb-4">
              Tu solución completa para la gestión empresarial. Simplifica tu negocio con nuestras herramientas inteligentes.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Linkedin size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white mb-4">Producto</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/funciones" className="text-sm hover:text-white transition-colors">
                  Funciones
                </Link>
              </li>
              <li>
                <Link href="/precios" className="text-sm hover:text-white transition-colors">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/casos-uso" className="text-sm hover:text-white transition-colors">
                  Casos de uso
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-sm hover:text-white transition-colors">
                  Documentación
                </Link>
              </li>
              <li>
                <Link href="/api-reference" className="text-sm hover:text-white transition-colors">
                  API
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/empresa" className="text-sm hover:text-white transition-colors">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm hover:text-white transition-colors">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm hover:text-white transition-colors">
                  Términos
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Soporte</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/docs" className="text-sm hover:text-white transition-colors">
                  Centro de ayuda
                </Link>
              </li>
              <li>
                <Link href="/portal/soporte" className="text-sm hover:text-white transition-colors">
                  Soporte técnico
                </Link>
              </li>
              <li>
                <Link href="/status" className="text-sm hover:text-white transition-colors">
                  Estado del sistema
                </Link>
              </li>
              <li>
                <a href="mailto:soporte@axiomaprint.com" className="text-sm hover:text-white transition-colors">
                  soporte@axiomaprint.com
                </a>
              </li>
              <li>
                <a href="tel:+34900000000" className="text-sm hover:text-white transition-colors">
                  900 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">
              © {new Date().getFullYear()} Axiomaprint. Todos los derechos reservados.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <Link href="/privacy" className="text-sm hover:text-white transition-colors">
                Privacidad
              </Link>
              <Link href="/terms" className="text-sm hover:text-white transition-colors">
                Términos
              </Link>
              <Link href="/cookies" className="text-sm hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}