# AI-Powered Portfolio Website - Setup Guide

## Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB (local or Atlas)
- Git

## Environment Setup

### 1. Clone Repository
\`\`\`bash
git clone https://github.com/risdiansyah29/ai-portfolio.git
cd ai-portfolio
\`\`\`

### 2. Backend Setup

\`\`\`bash
cd backend
npm install
\`\`\`

Create `.env` file:
\`\`\`bash
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

MONGODB_URI=mongodb://localhost:27017/ai-portfolio

OPENAI_API_KEY=your-openai-api-key-here
OPENAI_MODEL=gpt-4-turbo-preview

GITHUB_TOKEN=your-github-token-here
GITHUB_USERNAME=risdiansyah29

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-email-password
ADMIN_EMAIL=risdiansyah29@gmail.com

JWT_SECRET=your-jwt-secret-key-here
JWT_EXPIRE=7d
\`\`\`

Start backend:
\`\`\`bash
npm run dev
\`\`\`

### 3. Frontend Setup

\`\`\`bash
cd ../frontend
npm install
\`\`\`

Create `.env` file:
\`\`\`bash
VITE_API_URL=http://localhost:5000/api
\`\`\`

Start frontend:
\`\`\`bash
npm run dev
\`\`\`

### 4. Access Application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API: http://localhost:5000/api

## MongoDB Setup

### Option 1: Local MongoDB
\`\`\`bash
# macOS with Homebrew
brew install mongodb-community
brew services start mongodb-community

# Linux (Ubuntu)
sudo apt-get install -y mongodb

# Windows
# Download from https://www.mongodb.com/try/download/community
\`\`\`

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in .env

## OpenAI API Setup
1. Sign up at https://platform.openai.com
2. Create API key
3. Add to .env as OPENAI_API_KEY
4. Set up billing

## GitHub API Setup
1. Go to https://github.com/settings/tokens
2. Create Personal Access Token
3. Add to .env as GITHUB_TOKEN

## Email Configuration (Gmail)
1. Enable 2-factor authentication on Gmail
2. Generate App Password
3. Use app password in SMTP_PASS

## Deployment

### Heroku Deployment

#### Backend
\`\`\`bash
cd backend
heroku create your-portfolio-api
git push heroku main
heroku config:set OPENAI_API_KEY=your-key
# ... set other environment variables
\`\`\`

#### Frontend (Vercel)
\`\`\`bash
cd frontend
npm install -g vercel
vercel
# Follow prompts
\`\`\`

### Docker Deployment

Create docker-compose.yml:
\`\`\`yaml
version: '3.8'
services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://mongodb:27017/ai-portfolio
      OPENAI_API_KEY: ${OPENAI_API_KEY}
      GITHUB_TOKEN: ${GITHUB_TOKEN}
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  mongo_data:
\`\`\`

Run:
\`\`\`bash
docker-compose up -d
\`\`\`

## Troubleshooting

### Port Already in Use
\`\`\`bash
# Find process using port
lsof -i :5000
# Kill process
kill -9 <PID>
\`\`\`

### MongoDB Connection Error
- Check MongoDB is running
- Verify connection string
- Check firewall settings

### OpenAI API Errors
- Verify API key is correct
- Check account has credits
- Monitor rate limits

### CORS Errors
- Verify CORS_ORIGIN in backend .env
- Check frontend is making requests to correct URL