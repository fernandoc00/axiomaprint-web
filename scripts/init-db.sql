-- Initial database setup for Axiomaprint Web
-- This script runs when PostgreSQL container is first created

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Set default timezone
SET timezone = 'Europe/Madrid';

-- Create custom types if needed
DO $$ BEGIN
    CREATE TYPE subscription_status AS ENUM (
        'active',
        'canceled',
        'past_due',
        'trialing',
        'incomplete'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE plan_tier AS ENUM (
        'basic',
        'pro',
        'enterprise'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create indexes for better performance (if tables exist)
DO $$
BEGIN
    IF EXISTS (SELECT FROM pg_tables WHERE tablename = 'tenants') THEN
        CREATE INDEX IF NOT EXISTS idx_tenants_slug ON tenants(slug);
        CREATE INDEX IF NOT EXISTS idx_tenants_status ON tenants(status);
    END IF;

    IF EXISTS (SELECT FROM pg_tables WHERE tablename = 'users') THEN
        CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
        CREATE INDEX IF NOT EXISTS idx_users_tenant ON users(tenant_id);
    END IF;

    IF EXISTS (SELECT FROM pg_tables WHERE tablename = 'subscriptions') THEN
        CREATE INDEX IF NOT EXISTS idx_subscriptions_tenant ON subscriptions(tenant_id);
        CREATE INDEX IF NOT EXISTS idx_subscriptions_status ON subscriptions(status);
    END IF;
END
$$;

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE axiomaprint_web TO postgres;

-- Log successful initialization
DO $$
BEGIN
    RAISE NOTICE 'Database initialization completed successfully';
END
$$;