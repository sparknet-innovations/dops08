#!/bin/bash
# ---------------------------------------------------------
# 🔐 Trivy Vulnerability Scan Script
# Scans Docker images for HIGH & CRITICAL vulnerabilities
# Safe for free-tier use (no API key needed)
# ---------------------------------------------------------

set -e

# Define image names (use GitHub Actions environment variables if available)
FRONTEND_IMAGE=${FRONTEND_IMAGE:-frontend:latest}
BACKEND_IMAGE=${BACKEND_IMAGE:-backend:latest}

# Create report directory
REPORT_DIR="security/reports"
mkdir -p "$REPORT_DIR"

echo "==============================================="
echo "🔍 Starting Trivy scan for backend image: $BACKEND_IMAGE"
echo "==============================================="
trivy image --no-progress --severity HIGH,CRITICAL \
  --exit-code 1 \
  --format table \
  -o "$REPORT_DIR/backend_scan.txt" \
  "$BACKEND_IMAGE" || echo "⚠️ Backend scan completed with findings."

echo "==============================================="
echo "🔍 Starting Trivy scan for frontend image: $FRONTEND_IMAGE"
echo "==============================================="
trivy image --no-progress --severity HIGH,CRITICAL \
  --exit-code 1 \
  --format table \
  -o "$REPORT_DIR/frontend_scan.txt" \
  "$FRONTEND_IMAGE" || echo "⚠️ Frontend scan completed with findings."

echo "✅ All Trivy scans completed. Reports stored in: $REPORT_DIR/"
ls -l "$REPORT_DIR"
