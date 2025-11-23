#!/bin/bash
set -e

# Cek apakah file dump ada
if [ -f /strapi_backup.dump ]; then
    echo "Restoring database from binary dump..."
    pg_restore --verbose --clean --if-exists --no-owner --no-privileges --username="$POSTGRES_USER" --dbname="$POSTGRES_DB" /strapi_backup.dump
else
    echo "Dump file not found, skipping restore."
fi
