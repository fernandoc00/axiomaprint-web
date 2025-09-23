# Axiomaprint Web - Plataforma Corporativa y Portal SaaS

Sistema web completo para Axiomaprint que incluye la web corporativa, sistema de suscripciones, portal de clientes y gestión de pagos con Stripe.

## 🚀 Características

### Web Corporativa
- **Landing page** optimizada para conversión
- **Páginas informativas**: Funciones, Precios, Casos de uso, Empresa
- **Blog corporativo** con MDX
- **Documentación** y API reference
- **SEO optimizado** con meta tags y sitemap

### Sistema de Suscripciones
- **Planes de precios** (Basic, Pro, Enterprise)
- **Checkout con Stripe** integrado
- **Trial de 30 días** automático
- **Gestión de suscripciones** y facturación recurrente
- **Webhooks** para eventos de pago

### Portal de Clientes
- **Dashboard** personalizado por tenant
- **Gestión de facturas** y documentos
- **Portal de soporte** integrado
- **Self-service** para actualizaciones de plan

### Multi-tenancy
- **Aislamiento de datos** por empresa
- **Subdominios personalizados**
- **Branding** configurable por tenant
- **Límites y features** por plan

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14 con App Router
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui
- **Database**: PostgreSQL + Prisma ORM
- **Payments**: Stripe
- **Auth**: NextAuth.js
- **Email**: Resend/SMTP
- **Hosting**: Vercel/Railway

## 📦 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/axiomaprint/axiomaprint-web.git
cd axiomaprint-web
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env.local
# Editar .env.local con tus credenciales
```

### 4. Configurar base de datos
```bash
# Crear base de datos PostgreSQL
createdb axiomaprint_web

# Ejecutar migraciones
npx prisma migrate dev

# Generar cliente de Prisma
npx prisma generate

# (Opcional) Seed de datos de prueba
npm run db:seed
```

### 5. Configurar Stripe

#### Crear productos y precios en Stripe Dashboard:
1. Ir a https://dashboard.stripe.com/products
2. Crear planes: Basic, Pro, Enterprise
3. Copiar los Price IDs a `.env.local`

#### Configurar webhook:
```bash
# Instalar Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Escuchar webhooks localmente
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 6. Iniciar desarrollo
```bash
npm run dev
```

Abrir http://localhost:3000

## 🔧 Configuración

### Variables de Entorno Requeridas

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/axiomaprint_web"

# Authentication
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# Stripe
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Laravel API (Backend existente)
LARAVEL_API_URL="http://localhost:8000"
LARAVEL_API_KEY="your-api-key"
```

## 📁 Estructura del Proyecto

```
axiomaprint-web/
├── app/                    # Next.js App Router
│   ├── (marketing)/       # Páginas públicas
│   │   ├── page.tsx      # Homepage
│   │   ├── precios/      # Pricing
│   │   └── ...
│   ├── api/              # API Routes
│   │   ├── checkout/     # Stripe checkout
│   │   ├── webhooks/     # Webhooks handlers
│   │   └── tenant/       # Tenant management
│   ├── portal/           # Portal de clientes
│   │   ├── dashboard/
│   │   ├── facturas/
│   │   └── soporte/
│   └── layout.tsx        # Root layout
├── components/            # Componentes React
│   ├── ui/               # Shadcn components
│   ├── layout/           # Layout components
│   └── marketing/        # Marketing components
├── lib/                   # Utilidades
│   ├── db/               # Prisma client
│   ├── stripe/           # Stripe config
│   └── auth/             # Auth config
├── prisma/                # Schema y migraciones
└── public/                # Assets estáticos
```

## 🔗 Integración con Laravel Backend

### Endpoint de Provisioning

El backend Laravel debe exponer:

```php
POST /api/tenants/provision
{
  "tenantId": "cuid",
  "name": "Empresa Demo",
  "slug": "empresa-demo",
  "email": "admin@empresa.com",
  "plan": "Pro",
  "features": {...},
  "limits": {...}
}
```

### Configuración en Laravel

1. Crear tabla `tenants`
2. Implementar multi-database o schema separation
3. Crear endpoint de provisioning
4. Configurar subdominios

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add STRIPE_SECRET_KEY
# etc...
```

### Docker
```bash
# Build
docker build -t axiomaprint-web .

# Run
docker run -p 3000:3000 --env-file .env axiomaprint-web
```

## 📝 Flujo de Usuario

1. **Registro**: Usuario selecciona plan en `/precios`
2. **Checkout**: Pago con Stripe Checkout
3. **Provisioning**: Webhook crea tenant
4. **Onboarding**: Usuario configura empresa
5. **Acceso**: Login en portal con subdomain

## 🧪 Testing

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 📊 Monitoreo

### Analytics (Opcional)
- Google Analytics 4
- PostHog
- Plausible

### Error Tracking (Opcional)
- Sentry
- LogRocket

### Uptime Monitoring
- Better Uptime
- Pingdom

## 🤝 Contribuir

1. Fork el proyecto
2. Crear feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Proprietary - Axiomaprint © 2024

## 🆘 Soporte

- Email: soporte@axiomaprint.com
- Docs: https://docs.axiomaprint.com
- Status: https://status.axiomaprint.com

## 🔄 Roadmap

- [ ] App móvil React Native
- [ ] Marketplace de integraciones
- [ ] API GraphQL
- [ ] Internacionalización (i18n)
- [ ] A/B Testing framework
- [ ] Customer portal v2

---

Desarrollado con ❤️ por el equipo de Axiomaprint