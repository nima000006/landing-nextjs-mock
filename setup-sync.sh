#!/bin/bash

# Hybrid APK Sync - Quick Start Script
# This script helps you test the sync functionality locally

set -e

echo "🚀 Setting up Hybrid APK Sync..."
echo ""

# Step 1: Create directories
echo "📁 Creating directories..."
mkdir -p public/downloads/android

# Step 2: Create a dummy APK for testing (if needed)
if [ ! -f "public/downloads/android/daneshjouyar-v1.0.0.apk" ]; then
  echo "📦 Creating dummy APK file for testing..."
  echo "This is a test APK file" > public/downloads/android/daneshjouyar-v1.0.0.apk
  echo "⚠️  Remember to replace this with your actual APK file!"
fi

# Step 3: Check if .env.local exists
if [ ! -f ".env.local" ]; then
  echo "⚙️  Creating .env.local from .env.example..."
  cp .env.example .env.local
  echo "✅ .env.local created! Please update it with your actual values."
else
  echo "✅ .env.local already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your API credentials"
echo "2. Replace the dummy APK with your actual APK file"
echo "3. Run 'npm run dev' to start the development server"
echo "4. Test the sync manually: curl -X POST http://localhost:3000/api/sync-app-assets -H \"Authorization: Bearer your-secret-key\""
echo ""
echo "For ArvanCloud deployment, see ARVANCLOUD_DEPLOYMENT.md"
