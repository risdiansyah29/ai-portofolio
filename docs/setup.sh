#!/bin/bash

echo "🚀 AI Portfolio Setup Script"
echo "======================================"

# Create folder structure
mkdir -p backend/src/{config,controllers,middleware,models,routes,services,data}
mkdir -p frontend/src/{components,hooks,pages,services,store,i18n/locales,data}
mkdir -p frontend/public
mkdir -p docs

echo "✅ Folder structure created"

# Create backend package.json
cd backend
npm init -y
npm install express cors dotenv mongoose axios openai langchain express-rate-limit helmet morgan bcryptjs jsonwebtoken nodemailer multer
npm install --save-dev nodemon eslint

cd ..

# Create frontend package.json
cd frontend
npm init -y -D vite @vitejs/plugin-react tailwindcss postcss autoprefixer eslint eslint-plugin-react
npm install react react-dom react-router-dom framer-motion axios react-markdown react-syntax-highlighter zustand i18next react-i18next date-fns react-hot-toast lucide-react

cd ..

echo "✅ Dependencies installed"
echo "🎉 Setup complete! Open folder di VS Code"