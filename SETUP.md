# TruthLens Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### 1. Frontend Setup

```bash
# Navigate to frontend directory
cd truthlens/truth-lens

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will run on `http://localhost:3000`

### 2. Backend Setup

```bash
# Navigate to backend directory
cd truthlens/truth-lens/backend

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Start development server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Test the Application

1. Open `http://localhost:3000` in your browser
2. Paste any text in the input field
3. Click "Analyze" to see the results

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
```

### API Integration

The frontend is configured to connect to the backend at `http://localhost:5000`. 
If you change the backend port, update `src/services/api.js`.

## 📁 Project Structure

```
truthlens/
├── src/                    # Frontend React app
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── services/          # API services
│   └── styles/            # CSS styles
├── backend/               # Backend API server
│   ├── services/          # Analysis services
│   └── server.js          # Express server
└── public/                # Static files
```

## 🛠️ Development

### Frontend Development
- React 19 with hooks
- Tailwind CSS for styling
- Axios for API calls

### Backend Development
- Express.js server
- Natural language processing
- Sentiment analysis
- Bias detection algorithms

## 🧪 Testing

```bash
# Frontend tests
npm test

# Backend tests
cd backend
npm test
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
```

### Backend (Heroku/Railway)
```bash
cd backend
npm start
```

## 🔍 Features

- **Text Analysis**: Analyzes any text for bias, sentiment, and fact-checking
- **Real-time Processing**: Fast analysis using NLP algorithms
- **Responsive Design**: Works on desktop and mobile
- **API Integration**: Ready for external fact-checking APIs

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**: Change PORT in .env file
2. **CORS errors**: Ensure backend is running on correct port
3. **Module not found**: Run `npm install` in both directories

### Getting Help

- Check the console for error messages
- Verify both frontend and backend are running
- Ensure all dependencies are installed 