'use client';

import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  FileText,
  Calculator,
  Users,
  Package,
  BarChart3,
  CreditCard,
  Settings,
  Zap,
  Building,
  User,
  Building2,
  Store,
  Truck,
  Utensils,
  Hammer,
  Stethoscope,
  GraduationCap,
  Palette,
  ChevronRight
} from 'lucide-react';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const functionalitiesMenu = [
  {
    category: 'Facturación y Finanzas',
    items: [
      {
        icon: FileText,
        title: 'Facturación',
        description: 'Facturas profesionales en segundos',
        href: '/funciones/facturacion'
      },
      {
        icon: Calculator,
        title: 'Presupuestos',
        description: 'Cotiza y convierte a facturas',
        href: '/funciones/presupuestos'
      },
      {
        icon: CreditCard,
        title: 'Pagos y Cobros',
        description: 'Control total de tu tesorería',
        href: '/funciones/pagos'
      },
      {
        icon: BarChart3,
        title: 'Contabilidad',
        description: 'Informes financieros automáticos',
        href: '/funciones/contabilidad'
      }
    ]
  },
  {
    category: 'Gestión Empresarial',
    items: [
      {
        icon: Users,
        title: 'Gestión de Clientes',
        description: 'CRM integrado y centralizado',
        href: '/funciones/clientes'
      },
      {
        icon: Package,
        title: 'Inventario',
        description: 'Control de stock en tiempo real',
        href: '/funciones/inventario'
      },
      {
        icon: Building,
        title: 'Multi-empresa',
        description: 'Gestiona varias empresas',
        href: '/funciones/multi-empresa'
      },
      {
        icon: Settings,
        title: 'Configuración',
        description: 'Personaliza tu experiencia',
        href: '/funciones/configuracion'
      }
    ]
  },
  {
    category: 'Análisis e Integraciones',
    items: [
      {
        icon: BarChart3,
        title: 'Informes Avanzados',
        description: 'Dashboards y métricas clave',
        href: '/funciones/informes'
      },
      {
        icon: Zap,
        title: 'Automatizaciones',
        description: 'Flujos de trabajo inteligentes',
        href: '/funciones/automatizaciones'
      },
      {
        icon: Settings,
        title: 'Integraciones',
        description: 'Conecta con tus herramientas',
        href: '/funciones/integraciones'
      },
      {
        icon: FileText,
        title: 'API & Webhooks',
        description: 'Desarrollo personalizado',
        href: '/funciones/api'
      }
    ]
  }
];

const businessTypesMenu = [
  {
    category: 'Por tamaño de empresa',
    items: [
      {
        icon: User,
        title: 'Autónomos',
        description: 'Soluciones para freelancers',
        href: '/casos-uso/autonomos'
      },
      {
        icon: Building,
        title: 'Pequeñas Empresas',
        description: 'Equipos de 2-10 personas',
        href: '/casos-uso/pequenas-empresas'
      },
      {
        icon: Building2,
        title: 'Empresas Medianas',
        description: 'Organizaciones de 10-100 empleados',
        href: '/casos-uso/empresas-medianas'
      },
      {
        icon: Building2,
        title: 'Grandes Corporaciones',
        description: 'Soluciones enterprise escalables',
        href: '/casos-uso/corporaciones'
      }
    ]
  },
  {
    category: 'Por sector',
    items: [
      {
        icon: Store,
        title: 'Comercio y Retail',
        description: 'Tiendas físicas y online',
        href: '/sectores/comercio'
      },
      {
        icon: Palette,
        title: 'Agencias Creativas',
        description: 'Diseño, marketing y publicidad',
        href: '/sectores/agencias'
      },
      {
        icon: Hammer,
        title: 'Construcción',
        description: 'Obra, reformas y materiales',
        href: '/sectores/construccion'
      },
      {
        icon: Truck,
        title: 'Logística',
        description: 'Transporte y distribución',
        href: '/sectores/logistica'
      }
    ]
  },
  {
    category: 'Servicios especializados',
    items: [
      {
        icon: Stethoscope,
        title: 'Servicios Sanitarios',
        description: 'Clínicas y consultas médicas',
        href: '/sectores/sanitarios'
      },
      {
        icon: GraduationCap,
        title: 'Educación',
        description: 'Centros formativos y academias',
        href: '/sectores/educacion'
      },
      {
        icon: Utensils,
        title: 'Hostelería',
        description: 'Restaurantes y hoteles',
        href: '/sectores/hosteleria'
      },
      {
        icon: Settings,
        title: 'Servicios Profesionales',
        description: 'Consultorías y asesorías',
        href: '/sectores/servicios-profesionales'
      }
    ]
  }
];

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  const [activeTab, setActiveTab] = useState<'funcionalidades' | 'empresas'>('funcionalidades');

  return (
    <div
      className={cn(
        "absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-2xl z-50 transition-all duration-300",
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      )}
    >
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-8 mb-8 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('funcionalidades')}
            className={cn(
              "pb-4 px-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === 'funcionalidades'
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            )}
          >
            Funcionalidades
          </button>
          <button
            onClick={() => setActiveTab('empresas')}
            className={cn(
              "pb-4 px-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === 'empresas'
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            )}
          >
            Tipos de empresa
          </button>
        </div>

        {/* Funcionalidades Content */}
        {activeTab === 'funcionalidades' && (
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-3 gap-8">
                {functionalitiesMenu.map((category) => (
                  <div key={category.category}>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                      {category.category}
                    </h3>
                    <div className="space-y-3">
                      {category.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className="group flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                          >
                            <Icon className="w-5 h-5 text-blue-600 mt-0.5 group-hover:scale-110 transition-transform" />
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600">
                                {item.title}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {item.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Section */}
            <div className="lg:border-l lg:border-gray-200 dark:border-gray-700 lg:pl-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ¿Nuevo en Axiomaprint?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Descubre cómo podemos ayudarte a optimizar tu negocio con una demo personalizada.
                </p>
                <Link
                  href="/contacto"
                  onClick={onClose}
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Solicitar demo
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Empresas Content */}
        {activeTab === 'empresas' && (
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-3 gap-8">
                {businessTypesMenu.map((category) => (
                  <div key={category.category}>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                      {category.category}
                    </h3>
                    <div className="space-y-3">
                      {category.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className="group flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                          >
                            <Icon className="w-5 h-5 text-blue-600 mt-0.5 group-hover:scale-110 transition-transform" />
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600">
                                {item.title}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {item.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Section */}
            <div className="lg:border-l lg:border-gray-200 dark:border-gray-700 lg:pl-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ¿No encuentras tu sector?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Axiomaprint se adapta a cualquier tipo de negocio. Contacta con nosotros para una solución personalizada.
                </p>
                <Link
                  href="/contacto"
                  onClick={onClose}
                  className="inline-flex items-center text-sm font-medium text-green-600 hover:text-green-700"
                >
                  Hablar con un experto
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}