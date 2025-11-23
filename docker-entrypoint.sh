#!/bin/sh
set -e

# Path file backup di dalam container (sesuai mapping di docker-compose nanti)
BACKUP_FILE="/opt/app/strapi_backup.dump"
MARKER_FILE="/opt/app/.restore_completed"

echo "🔍 Checking for auto-restore..."

# Cek apakah restore sudah pernah dilakukan sebelumnya
if [ -f "$MARKER_FILE" ]; then
    echo "✅ Database already restored (marker found). Skipping import."
else
    # Cek apakah file backup ada
    if [ -f "$BACKUP_FILE" ]; then
        echo "⚠️ Backup file found! Starting automatic restore..."
        echo "⏳ Please wait, importing data from $BACKUP_FILE..."
        
        # Jalankan perintah restore Strapi
        # --force digunakan untuk menimpa data jika ada konflik
        npm run strapi import -- -f "$BACKUP_FILE" --force
        
        # Buat file penanda agar tidak restore lagi di restart berikutnya
        touch "$MARKER_FILE"
        echo "✅ Restore finished successfully!"
    else
        echo "ℹ️ No backup file found at $BACKUP_FILE. Starting fresh."
    fi
fi

# Jalankan command utama (npm run start)
echo "🚀 Starting Strapi..."
exec "$@"
