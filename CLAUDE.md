# CLAUDE.md - Axiomaprint Web

Este archivo proporciona contexto a Claude Code (claude.ai/code) cuando trabajes en este proyecto.

## 📋 Resumen del Proyecto

**Axiomaprint Web** es la web corporativa profesional para vender y promocionar nuestro sistema de gestión empresarial Axiomaprint. Es una plataforma SaaS dirigida a autónomos y empresas que necesitan gestionar facturación, presupuestos, contabilidad y más. Funciona como frontend comercial y sistema de suscripciones que se conecta con el backend Laravel existente en `axiomaprint-saas`.

### 🎯 Público Objetivo
- **Autónomos**: Freelancers y trabajadores independientes
- **Pequeñas empresas**: Startups y PYMEs
- **Empresas medianas**: Que buscan centralizar su gestión

### 🔥 Propuesta de Valor
- **Todo en uno**: Facturación, presupuestos, contabilidad, inventario
- **Fácil de usar**: Interfaz intuitiva y moderna
- **Automatización**: Reduce tareas manuales y errores
- **Cumplimiento legal**: Facturación electrónica y normativas

## 🏗️ Arquitectura

### Este Proyecto (axiomaprint-web)
- **Framework**: Next.js 14 con App Router
- **Frontend**: React 18 + TypeScript
- **Estilos**: Tailwind CSS + Shadcn/ui
- **Base de datos**: PostgreSQL + Prisma ORM
- **Pagos**: Stripe Checkout + Webhooks
- **Auth**: NextAuth.js
- **Hosting**: Vercel/Railway

### Proyecto Backend (axiomaprint-saas)
- **Framework**: Laravel 12
- **API**: RESTful con Sanctum
- **Base de datos**: MySQL
- **Ubicación**: `/home/nando/Escritorio/axiomaprint-saas`

## 🔗 Integración entre Proyectos

### 1. Flujo de Registro/Provisioning
```
Usuario → axiomaprint-web (Stripe) → Webhook → Laravel API → Crear Tenant
```

### 2. Endpoints Laravel Requeridos
```php
POST /api/tenants/provision
{
  "tenantId": "cuid",
  "name": "Empresa",
  "slug": "empresa",
  "email": "admin@empresa.com",
  "plan": "Pro",
  "features": {...},
  "limits": {...}
}
```

### 3. Variables de Entorno Críticas
```env
LARAVEL_API_URL=http://localhost:8000
LARAVEL_API_KEY=your-api-key
LARAVEL_API_SECRET=your-secret
```

## 📁 Estructura de Carpetas

```
axiomaprint-web/
├── app/
│   ├── (marketing)/     # Páginas públicas
│   ├── api/             # Backend Next.js
│   │   ├── checkout/    # Stripe checkout
│   │   ├── webhooks/    # Webhooks handlers
│   │   └── tenant/      # Gestión tenants
│   └── portal/          # App cliente (post-login)
├── components/
│   ├── ui/              # Shadcn components
│   └── layout/          # Navbar, Footer
├── lib/
│   ├── db/              # Prisma client
│   ├── stripe/          # Stripe config
│   └── auth/            # NextAuth config
└── prisma/
    └── schema.prisma    # Multi-tenancy schema
```

## 💳 Sistema de Pagos

### Planes Configurados
- **Basic**: €29/mes - 100 facturas, 3 usuarios
- **Pro**: €79/mes - 1000 facturas, 10 usuarios
- **Enterprise**: €199/mes - Ilimitado

### Stripe Webhooks Events
- `checkout.session.completed` → Crear tenant
- `customer.subscription.updated` → Actualizar status
- `customer.subscription.deleted` → Cancelar tenant
- `invoice.paid` → Registrar pago
- `invoice.payment_failed` → Marcar como impago

## 🔐 Multi-tenancy

### Schema Principal
- `tenants` - Empresas/clientes
- `subscriptions` - Suscripciones Stripe
- `plans` - Planes disponibles
- `users` - Usuarios por tenant

### Aislamiento
- Cada tenant tiene un `slug` único
- Subdominios: `{slug}.axiomaprint.com`
- Base de datos compartida con row-level security

## 🚀 Comandos Principales

```bash
# Desarrollo
npm run dev           # Inicia servidor dev

# Base de datos
npx prisma migrate dev    # Ejecutar migraciones
npx prisma studio        # GUI para ver datos
npx prisma generate      # Regenerar cliente

# Stripe (desarrollo)
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Build
npm run build       # Build producción
npm run start       # Iniciar producción

# Calidad
npm run lint        # Linting
npm run typecheck   # Type checking
```

## 🔧 Configuración Inicial

1. **Clonar y instalar**
   ```bash
   cd axiomaprint-web
   npm install
   ```

2. **Configurar `.env.local`**
   - Copiar `.env.example` → `.env.local`
   - Añadir credenciales Stripe
   - Configurar DATABASE_URL
   - Añadir LARAVEL_API_URL y keys

3. **Base de datos**
   ```bash
   npx prisma migrate dev
   npx prisma db seed  # Opcional: datos de prueba
   ```

4. **Stripe Dashboard**
   - Crear productos (Basic, Pro, Enterprise)
   - Copiar Price IDs a `.env.local`
   - Configurar webhook endpoint

## ⚠️ Consideraciones Importantes

### NO hacer:
- No exponer STRIPE_SECRET_KEY en frontend
- No hacer llamadas directas a Laravel desde cliente
- No usar rutas API sin autenticación
- No commitear `.env.local`

### SÍ hacer:
- Usar API Routes para llamadas a Laravel
- Validar webhooks de Stripe
- Implementar rate limiting
- Usar HTTPS en producción
- Mantener sincronizados los planes

## 🐛 Debugging

### Webhooks Stripe no funcionan
```bash
# Verificar webhook secret
stripe listen --print-secret

# Ver logs
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### Errores de Prisma
```bash
# Resetear DB
npx prisma migrate reset

# Regenerar cliente
npx prisma generate
```

### CORS con Laravel
Verificar en Laravel:
- `config/cors.php`
- Middleware CORS activo
- Headers correctos

## 📚 Enlaces Útiles

- [Documentación Next.js](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Stripe Docs](https://stripe.com/docs)
- [Shadcn/ui](https://ui.shadcn.com)

## 🤝 Relación con axiomaprint-saas

Este proyecto (web) maneja:
- Landing y marketing
- Registro y pagos
- Portal básico de cliente

El proyecto Laravel maneja:
- Toda la lógica de negocio
- Facturas, presupuestos, etc.
- API para el dashboard completo
- Multi-empresa real

## 💡 Tips para Claude

1. **Al hacer cambios en API**: Verificar impacto en ambos proyectos
2. **Multi-tenancy**: Siempre filtrar por `tenantId`
3. **Pagos**: Nunca procesar pagos directamente, usar Stripe
4. **Seguridad**: Validar todo en backend, no confiar en cliente
5. **Performance**: Usar React Query para cache en portal

## 🔄 INSTRUCCIONES PARA TRABAJAR CON AMBOS PROYECTOS

### Relación Explícita
**Este proyecto se conecta con el backend en `/home/nando/Escritorio/axiomaprint-saas`**

### Comandos de Referencia Útiles
Cuando necesites verificar o modificar algo en el backend Laravel, usa estos comandos:

```bash
# Ver controladores del backend
cat /home/nando/Escritorio/axiomaprint-saas/backend/app/Http/Controllers/AuthController.php
cat /home/nando/Escritorio/axiomaprint-saas/backend/app/Http/Controllers/TenantController.php

# Ver rutas API del backend
cat /home/nando/Escritorio/axiomaprint-saas/backend/routes/api.php

# Ver modelos del backend
ls /home/nando/Escritorio/axiomaprint-saas/backend/app/Models/

# Ver migraciones del backend
ls /home/nando/Escritorio/axiomaprint-saas/backend/database/migrations/
```

### Sincronización Requerida
**IMPORTANTE**: Siempre asegúrate de que:

1. **Los endpoints coincidan** entre este proyecto y el backend Laravel
2. **Los tipos de datos** sean consistentes (TypeScript ↔ PHP)
3. **Las validaciones** estén duplicadas (frontend + backend)
4. **Los tokens de autenticación** sean compatibles

### Archivos Clave para Sincronización

#### En este proyecto (Next.js):
- `/app/api/tenant/provision/route.ts` → Debe llamar a Laravel
- `/lib/types/tenant.ts` → Tipos TypeScript
- `/app/api/webhooks/stripe/route.ts` → Provisioning

#### En proyecto Laravel:
- `/backend/app/Http/Controllers/TenantController.php` → Endpoint provisioning
- `/backend/app/Models/Tenant.php` → Modelo tenant
- `/backend/routes/api.php` → Rutas API

### Verificaciones Cruzadas

Antes de hacer cambios importantes, verifica:

```bash
# 1. Que el endpoint existe en Laravel
grep -r "tenants/provision" /home/nando/Escritorio/axiomaprint-saas/backend/routes/

# 2. Que los campos del modelo coinciden
cat /home/nando/Escritorio/axiomaprint-saas/backend/app/Models/Company.php

# 3. Que las validaciones son iguales
grep -r "StoreClientRequest" /home/nando/Escritorio/axiomaprint-saas/backend/app/Http/Requests/
```

### Flujo de Desarrollo Recomendado

1. **Cambios en API**: Primero en Laravel, luego actualizar tipos en Next.js
2. **Nuevas features**: Crear endpoint en Laravel → Consumir desde Next.js
3. **Validaciones**: Siempre en ambos lados (cliente + servidor)
4. **Testing**: Probar integración completa end-to-end

### Comandos para Testing Integrado

```bash
# Terminal 1: Laravel Backend
cd /home/nando/Escritorio/axiomaprint-saas
docker-compose up

# Terminal 2: Next.js Frontend
cd /home/nando/Escritorio/axiomaprint-web
npm run dev

# Terminal 3: Stripe Webhooks
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

**RECUERDA**: Este proyecto (web) y el backend Laravel son **partes complementarias** del mismo sistema. Cualquier cambio en uno puede requerir ajustes en el otro.