# 🐳 Docker Setup - Axiomaprint Web

## 📋 Requisitos Previos

- Docker 20.10+
- Docker Compose 2.0+
- 4GB RAM mínimo
- 10GB espacio en disco

## 🚀 Inicio Rápido

### Desarrollo

```bash
# Iniciar todos los servicios en modo desarrollo
npm run docker:dev

# O con rebuild si hay cambios en Dockerfile
npm run docker:dev:build

# Ver logs
docker-compose -f docker-compose.dev.yml logs -f

# Detener servicios
npm run docker:dev:down
```

### Producción

```bash
# Copiar y configurar variables de entorno
cp .env.docker .env

# Construir e iniciar servicios
npm run docker:prod:build

# Ver logs
npm run docker:prod:logs

# Detener servicios
npm run docker:prod:down
```

## 📦 Servicios Incluidos

### docker-compose.yml (Producción)
- **web**: Aplicación Next.js (puerto 3000)
- **postgres**: PostgreSQL 15 (puerto 5432)
- **redis**: Redis cache (puerto 6379)
- **nginx**: Reverse proxy (puertos 80/443)
- **backup**: Servicio de backup automático

### docker-compose.dev.yml (Desarrollo)
- **web-dev**: Next.js con hot reload (puerto 3000)
- **postgres-dev**: PostgreSQL 15 (puerto 5432)
- **redis-dev**: Redis cache (puerto 6379)
- **mailhog**: Testing de emails (puerto 8025)
- **adminer**: GUI para base de datos (puerto 8080)
- **laravel-dev**: Backend Laravel opcional (puerto 8000)

## 🛠️ Comandos Útiles

### Gestión de Contenedores

```bash
# Ver contenedores activos
docker ps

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
# Crear backup manual
docker-compose exec postgres pg_dump -U postgres axiomaprint_web > backup.sql

# Restaurar backup
docker-compose exec -T postgres psql -U postgres axiomaprint_web < backup.sql

# Reset completo de la base de datos
npm run docker:dev:clean
npm run docker:dev:build
```

### Logs y Debugging

```bash
# Ver logs de un servicio específico
docker-compose logs -f web

# Ver logs con timestamp
docker-compose logs -f --timestamps

# Ver últimas 100 líneas
docker-compose logs --tail=100 web
```

## 🔧 Configuración

### Variables de Entorno

El archivo `.env.docker` contiene todas las variables necesarias para producción:

```env
# Base de datos
POSTGRES_USER=postgres
POSTGRES_PASSWORD=secure-password
POSTGRES_DB=axiomaprint_web

# Aplicación
NEXT_PUBLIC_APP_URL=https://axiomaprint.com
NEXTAUTH_SECRET=your-secret-key

# Stripe
STRIPE_PUBLIC_KEY=pk_live_xxx
STRIPE_SECRET_KEY=sk_live_xxx
```

### Volúmenes Persistentes

Los datos se almacenan en volúmenes Docker:

- `postgres-data`: Datos de PostgreSQL
- `redis-data`: Datos de Redis
- `./uploads`: Archivos subidos por usuarios
- `./backups`: Backups automáticos

### Networking

Red interna con subnet fijo:
- Subnet: 172.25.0.0/16
- Postgres: 172.25.0.2
- Redis: 172.25.0.3
- Web: 172.25.0.4

## 🔒 Seguridad

### Producción

1. **Cambiar contraseñas por defecto** en `.env.docker`
2. **Configurar SSL** en nginx/ssl/
3. **Limitar puertos expuestos** en docker-compose.yml
4. **Habilitar firewall** del host
5. **Configurar backups automáticos**

### Certificados SSL

```bash
# Crear directorio para certificados
mkdir -p nginx/ssl

# Copiar certificados
cp /path/to/cert.pem nginx/ssl/
cp /path/to/key.pem nginx/ssl/
```

## 🚨 Troubleshooting

### Problema: "Cannot connect to database"

```bash
# Verificar que PostgreSQL esté corriendo
docker-compose ps postgres

# Ver logs de PostgreSQL
docker-compose logs postgres

# Reiniciar solo PostgreSQL
docker-compose restart postgres
```

### Problema: "Port already in use"

```bash
# Encontrar proceso usando el puerto
lsof -i :3000

# Matar proceso
kill -9 <PID>

# O cambiar puerto en docker-compose.yml
ports:
  - "3001:3000"
```

### Problema: "Permission denied"

```bash
# Dar permisos al usuario de Docker
sudo usermod -aG docker $USER

# Reiniciar sesión
newgrp docker
```

### Problema: "Out of disk space"

```bash
# Limpiar contenedores no usados
docker system prune -a

# Limpiar volúmenes no usados
docker volume prune

# Ver espacio usado
docker system df
```

## 📊 Monitoreo

### Métricas de Contenedores

```bash
# Ver uso de recursos
docker stats

# Ver uso de un contenedor específico
docker stats axiomaprint-web
```

### Health Checks

```bash
# Ver estado de salud
docker-compose ps

# Ver detalles de health check
docker inspect axiomaprint-web --format='{{json .State.Health}}'
```

## 🔄 CI/CD

### GitHub Actions

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Build and push
        run: |
          docker build -t axiomaprint-web .
          docker push registry.example.com/axiomaprint-web
```

### Actualización Sin Downtime

```bash
# Construir nueva imagen
docker-compose build web

# Actualizar con zero-downtime
docker-compose up -d --no-deps --build web
```

## 📝 Notas Adicionales

### Desarrollo con Laravel

Para activar el contenedor Laravel en desarrollo:

```bash
# Iniciar con perfil Laravel
docker-compose -f docker-compose.dev.yml --profile with-laravel up
```

### Limpieza Completa

```bash
# Parar y eliminar todo (contenedores, redes, volúmenes)
docker-compose down -v --rmi all

# Limpiar sistema Docker completamente
docker system prune -a --volumes
```

### Backup Automático

El servicio de backup está configurado para ejecutarse diariamente. Para activarlo:

```bash
docker-compose --profile backup up -d backup
```

## 🆘 Soporte

Para problemas específicos de Docker:

1. Revisar logs: `docker-compose logs`
2. Verificar estado: `docker-compose ps`
3. Consultar documentación: [Docker Docs](https://docs.docker.com)
4. Abrir issue en GitHub