# 🐳 Docker Setup - Axiomaprint Web

## 📋 Requisitos Previos

- Docker 20.10+
- Docker Compose 2.0+
- 4GB RAM mínimo
- 10GB espacio en disco

## 🚀 Inicio Rápido

### Desarrollo

```bash
# Copiar variables de entorno de desarrollo
cp .env.development .env

# Iniciar servicios en modo desarrollo
npm run docker:up

# O con rebuild
npm run docker:build

# Ver logs
npm run docker:logs

# Detener servicios
npm run docker:down
```

### Producción

```bash
# Copiar y configurar variables de producción
cp .env.production .env
# Editar .env con tus valores reales

# Construir para producción
NODE_ENV=production npm run docker:build

# Iniciar en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f
```

## 📦 Servicios Incluidos

- **web**: Aplicación Next.js (puerto 3000)
- **postgres**: PostgreSQL 15 (puerto 5432)
- **redis**: Redis cache (puerto 6379)

## 🔧 Variables de Entorno

El único `docker-compose.yml` usa variables de entorno para configurarse:

```env
# Modo de ejecución
NODE_ENV=development|production

# Puertos
APP_PORT=3000
DB_PORT=5432
REDIS_PORT=6379

# Base de datos
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=axiomaprint_web

# URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# Stripe (si aplica)
STRIPE_PUBLIC_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
```

## 🛠️ Comandos Útiles

### Gestión de Contenedores

```bash
# Iniciar servicios
npm run docker:up

# Construir e iniciar
npm run docker:build

# Detener servicios
npm run docker:down

# Limpiar todo (incluye volúmenes)
npm run docker:clean

# Ver logs
npm run docker:logs

# Acceder al shell del contenedor web
npm run docker:shell

# Acceder a PostgreSQL
npm run docker:db

# Ejecutar migraciones
npm run docker:migrate

# Abrir Prisma Studio
npm run docker:studio
```

### Base de Datos

```bash
# Crear backup
docker-compose exec postgres pg_dump -U postgres axiomaprint_web > backup.sql

# Restaurar backup
docker-compose exec -T postgres psql -U postgres axiomaprint_web < backup.sql

# Reset completo de la base de datos
npm run docker:clean
npm run docker:build
```

## 🔄 Cambiar entre Desarrollo y Producción

### Para Desarrollo:
```bash
cp .env.development .env
npm run docker:build
```

### Para Producción:
```bash
cp .env.production .env
NODE_ENV=production npm run docker:build
```

## 🚨 Troubleshooting

### Problema: "Cannot connect to database"

```bash
# Verificar que PostgreSQL esté corriendo
docker-compose ps postgres

# Ver logs de PostgreSQL
docker-compose logs postgres

# Reiniciar PostgreSQL
docker-compose restart postgres
```

### Problema: "Port already in use"

```bash
# Cambiar puerto en .env
APP_PORT=3001

# Reiniciar
npm run docker:down
npm run docker:up
```

### Problema: "Permission denied"

```bash
# Dar permisos al usuario de Docker
sudo usermod -aG docker $USER

# Reiniciar sesión
newgrp docker
```

## 📊 Monitoreo

### Ver uso de recursos

```bash
docker stats
```

### Ver estado de salud

```bash
docker-compose ps
```

## 🔒 Seguridad para Producción

1. **Cambiar contraseñas por defecto** en `.env.production`
2. **Configurar NEXTAUTH_SECRET** con un valor seguro
3. **Usar HTTPS** en producción
4. **Limitar puertos expuestos** según necesidad
5. **Configurar backups automáticos**

## 📝 Notas Importantes

- El Dockerfile detecta automáticamente el entorno (dev/prod) basado en `NODE_ENV`
- En desarrollo, el código se monta como volumen para hot-reload
- En producción, se construye una imagen optimizada
- Los volúmenes de datos persisten entre reinicios

## 🆘 Soporte

Para problemas específicos:

1. Revisar logs: `npm run docker:logs`
2. Verificar estado: `docker-compose ps`
3. Limpiar y reconstruir: `npm run docker:clean && npm run docker:build`