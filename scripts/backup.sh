#!/bin/sh

# Database backup script for PostgreSQL
# Run this script daily via cron

set -e

# Configuration
BACKUP_DIR="/backups"
DB_HOST="${POSTGRES_HOST:-postgres}"
DB_PORT="${POSTGRES_PORT:-5432}"
DB_NAME="${POSTGRES_DB:-axiomaprint_web}"
DB_USER="${POSTGRES_USER:-postgres}"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/backup_${DB_NAME}_${TIMESTAMP}.sql"
RETENTION_DAYS=7

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Create backup
echo "Starting backup of $DB_NAME..."
PGPASSWORD=$POSTGRES_PASSWORD pg_dump \
    -h $DB_HOST \
    -p $DB_PORT \
    -U $DB_USER \
    -d $DB_NAME \
    --no-owner \
    --no-acl \
    > $BACKUP_FILE

# Compress backup
echo "Compressing backup..."
gzip $BACKUP_FILE

# Remove old backups
echo "Removing backups older than $RETENTION_DAYS days..."
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +$RETENTION_DAYS -delete

# Log success
echo "Backup completed successfully: ${BACKUP_FILE}.gz"

# Optional: Upload to S3 (uncomment if using AWS)
# if [ -n "$AWS_S3_BUCKET" ]; then
#     echo "Uploading to S3..."
#     aws s3 cp ${BACKUP_FILE}.gz s3://$AWS_S3_BUCKET/backups/
#     echo "Upload completed"
# fi

exit 0