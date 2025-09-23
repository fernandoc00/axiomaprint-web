#!/bin/bash

# Axiomaprint Web - Setup Script
# Este script configura el proyecto desde cero

set -e

echo "🚀 Iniciando configuración de Axiomaprint Web..."
echo ""

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para imprimir mensajes
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "ℹ $1"
}

# Verificar Node.js
print_info "Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    print_success "Node.js $NODE_VERSION encontrado"
else
    print_error "Node.js no está instalado"
    echo "Por favor, instala Node.js 18+ desde https://nodejs.org"
    exit 1
fi

# Verificar npm
print_info "Verificando npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    print_success "npm $NPM_VERSION encontrado"
else
    print_error "npm no está instalado"
    exit 1
fi

# Instalar dependencias
print_info "Instalando dependencias..."
npm install
print_success "Dependencias instaladas"

# Verificar archivo .env
if [ ! -f ".env.local" ]; then
    print_warning ".env.local no encontrado"

    if [ -f ".env.example" ]; then
        print_info "Copiando .env.example a .env.local..."
        cp .env.example .env.local
        print_success ".env.local creado"
        echo ""
        print_warning "IMPORTANTE: Edita .env.local con tus credenciales:"
        echo "  - DATABASE_URL"
        echo "  - NEXTAUTH_SECRET (genera con: openssl rand -base64 32)"
        echo "  - STRIPE_PUBLIC_KEY y STRIPE_SECRET_KEY"
        echo "  - LARAVEL_API_URL y LARAVEL_API_KEY"
        echo ""
    else
        print_error ".env.example no encontrado"
        exit 1
    fi
else
    print_success ".env.local existe"
fi

# Verificar PostgreSQL
print_info "Verificando PostgreSQL..."
if command -v psql &> /dev/null; then
    print_success "PostgreSQL encontrado"

    # Preguntar si quiere crear la base de datos
    read -p "¿Deseas crear la base de datos 'axiomaprint_web'? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Creando base de datos..."
        createdb axiomaprint_web 2>/dev/null || print_warning "La base de datos ya existe o no se pudo crear"
    fi
else
    print_warning "PostgreSQL no encontrado. Asegúrate de tenerlo instalado y configurado"
fi

# Configurar Prisma
print_info "Configurando Prisma..."

# Generar cliente de Prisma
print_info "Generando cliente de Prisma..."
npx prisma generate
print_success "Cliente de Prisma generado"

# Preguntar si ejecutar migraciones
read -p "¿Deseas ejecutar las migraciones de base de datos? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Ejecutando migraciones..."
    npx prisma migrate dev --name init
    print_success "Migraciones ejecutadas"
fi

# Verificar Stripe CLI (opcional)
print_info "Verificando Stripe CLI (opcional)..."
if command -v stripe &> /dev/null; then
    print_success "Stripe CLI encontrado"
    print_info "Puedes usar 'stripe listen --forward-to localhost:3000/api/webhooks/stripe' para webhooks locales"
else
    print_warning "Stripe CLI no encontrado"
    echo "Para desarrollo local con webhooks, instala Stripe CLI:"
    echo "  macOS: brew install stripe/stripe-cli/stripe"
    echo "  Linux/Windows: https://stripe.com/docs/stripe-cli"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
print_success "¡Configuración completada!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 Próximos pasos:"
echo ""
echo "1. Configura las variables de entorno en .env.local"
echo ""
echo "2. Configura Stripe:"
echo "   - Crea productos y planes en https://dashboard.stripe.com"
echo "   - Copia los Price IDs a .env.local"
echo ""
echo "3. Inicia el servidor de desarrollo:"
echo "   ${GREEN}npm run dev${NC}"
echo ""
echo "4. (Opcional) En otra terminal, escucha webhooks de Stripe:"
echo "   ${GREEN}stripe listen --forward-to localhost:3000/api/webhooks/stripe${NC}"
echo ""
echo "5. Abre http://localhost:3000"
echo ""
echo "📚 Documentación completa en README.md"
echo "💬 Soporte: soporte@axiomaprint.com"
echo ""