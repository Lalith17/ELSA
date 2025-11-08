# ELSA - Entity-Level Sentiment Analysis Platform

A full-stack web application for **Entity-Level Sentiment Analysis** using FinBERT, spaCy, and Benepar. This system extracts financial entities (ORG, PRODUCT) from text, identifies clause-level context, and performs sentiment classification.

![ELSA Platform](https://img.shields.io/badge/ELSA-v1.0.0-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)

## 🚀 Features

### Backend (FastAPI)

- **Entity Extraction**: Uses spaCy's `en_core_web_trf` model for NER
- **Clause-Level Parsing**: Benepar for constituent parsing
- **Sentiment Analysis**: FinBERT for financial sentiment classification
- **REST API**: Two main endpoints for text analysis and dataset evaluation
- **Performance Metrics**: Computes NER precision, recall, F1, and sentiment accuracy

### Frontend (React + Vite)

- **Text Analyzer**: Input text and get entity-level sentiment analysis
- **Dataset Evaluator**: Upload JSON datasets for comprehensive evaluation
- **Interactive Dashboard**: Clean, scientific UI with charts and metrics
- **Responsive Design**: Built with Tailwind CSS

## 📁 Project Structure

```
elsa-app/
├── backend/
│   ├── app/
│   │   ├── config/
│   │   │   └── settings.py          # Configuration settings
│   │   ├── models/
│   │   │   └── schemas.py           # Pydantic models
│   │   ├── routes/
│   │   │   └── analysis.py          # API endpoints
│   │   ├── services/
│   │   │   ├── elsa_service.py      # Core ELSA logic
│   │   │   └── text_processor.py    # Text processing utilities
│   │   └── main.py                  # FastAPI app
│   ├── requirements.txt
│   ├── run.py
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── TextAnalyzer.jsx
    │   │   └── DatasetEvaluator.jsx
    │   ├── services/
    │   │   └── api.js               # API client
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env
```

## 🛠️ Installation & Setup

### Prerequisites

- Python 3.9+
- Node.js 18+
- FinBERT model files (see below)

### Backend Setup

1. **Navigate to backend directory**:

   ```powershell
   cd elsa-app\backend
   ```

2. **Create and activate virtual environment**:

   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

3. **Install dependencies**:

   ```powershell
   pip install -r requirements.txt
   ```

4. **Download spaCy and Benepar models**:

   ```powershell
   python -m spacy download en_core_web_trf
   python -c "import benepar; benepar.download('benepar_en3')"
   ```

5. **Configure environment**:

   - Copy `.env.example` to `.env`
   - Set `MODEL_DIR` to your FinBERT model path

   ```powershell
   cp .env.example .env
   ```

6. **Run the backend server**:

   ```powershell
   python run.py
   ```

   Backend will be available at: `http://localhost:8000`
   API Documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**:

   ```powershell
   cd ..\frontend
   ```

2. **Install dependencies**:

   ```powershell
   npm install
   ```

3. **Run the development server**:

   ```powershell
   npm run dev
   ```

   Frontend will be available at: `http://localhost:5173`

## 📡 API Endpoints

### `POST /api/analyze-text`

Analyzes text and returns entity-level sentiments.

**Request:**

```json
{
  "text": "Apple Inc. reported record earnings this quarter."
}
```

**Response:**

```json
{
  "entities": [
    {
      "entity": "Apple Inc.",
      "label": "ORG",
      "sentiment": "POSITIVE",
      "confidence": 0.9523,
      "context": "_ORG_ reported record earnings this quarter.",
      "context_source": "benepar_clause"
    }
  ],
  "total_entities": 1
}
```

### `POST /api/evaluate-dataset`

Evaluates model performance on an annotated dataset.

**Request:** Upload JSON file with format:

```json
[
  {
    "content": "Text content...",
    "annotations": [
      {
        "value": "Entity Name",
        "label": "positive"
      }
    ]
  }
]
```

**Response:**

```json
{
  "metrics": {
    "ner_precision": 0.8542,
    "ner_recall": 0.8123,
    "ner_f1": 0.8328,
    "sentiment_accuracy": 0.7891,
    "end_to_end_accuracy": 0.7234,
    "total_gold_entities": 150,
    "total_predicted_entities": 145,
    "correctly_matched": 108,
    "skipped_items": 2
  },
  "message": "Evaluation completed on 50 items"
}
```

### `GET /api/health`

Health check endpoint.

## 🖥️ Usage Guide

### Text Analyzer

1. Navigate to **Text Analyzer** page
2. Enter or paste financial text
3. Click **Analyze Text**
4. View detected entities with sentiments, confidence scores, and contexts

### Dataset Evaluator

1. Navigate to **Dataset Evaluator** page
2. Upload JSON dataset (follow format specification)
3. Click **Run Evaluation**
4. View comprehensive metrics and visualizations

## 🔧 Configuration

### Backend Configuration (`backend/.env`)

```env
MODEL_DIR=./models/finbert          # Path to FinBERT model
API_HOST=0.0.0.0
API_PORT=8000
SENTIMENT_THRESHOLD=0.8             # Threshold for neutral classification
```

### Frontend Configuration (`frontend/.env`)

```env
VITE_API_URL=http://localhost:8000
```

## 📊 Model Information

### FinBERT Model

- **Purpose**: Financial sentiment classification
- **Output**: POSITIVE, NEGATIVE, or NEUTRAL (with confidence threshold)
- **Required**: Download from HuggingFace or use your trained model

### spaCy Model

- **Model**: `en_core_web_trf` (transformer-based)
- **Purpose**: Named Entity Recognition
- **Entities**: ORG (organizations), PRODUCT

### Benepar

- **Model**: `benepar_en3`
- **Purpose**: Constituency parsing for clause extraction

## 🚀 Production Deployment

### Backend

```powershell
# Install production server
pip install gunicorn

# Run with gunicorn
gunicorn app.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Frontend

```powershell
# Build for production
npm run build

# Serve the build folder with a static server
```

## 📈 Performance Notes

- **Model Loading**: Models are loaded once at startup and cached
- **Async Endpoints**: FastAPI endpoints use async for better performance
- **Batch Processing**: Dataset evaluation processes items sequentially
- **Memory**: Ensure sufficient RAM for transformer models (~2GB)

## 🐛 Troubleshooting

### Backend Issues

**Issue**: `Model not found`

- Ensure FinBERT model path is correct in `.env`
- Verify spaCy model is installed: `python -m spacy validate`

**Issue**: `Port already in use`

- Change `API_PORT` in `.env` or kill the process using port 8000

### Frontend Issues

**Issue**: `CORS error`

- Verify backend is running on port 8000
- Check CORS_ORIGINS in `backend/app/config/settings.py`

**Issue**: `Module not found`

- Run `npm install` to ensure all dependencies are installed

## 🔒 Security Notes

- For production, use environment variables for sensitive configurations
- Implement authentication/authorization for API endpoints
- Use HTTPS in production
- Validate and sanitize all user inputs
- Set appropriate CORS origins

## 📝 License

This project is for educational and research purposes.

## 👥 Contributing

Contributions are welcome! Please ensure:

- Code follows existing style
- All tests pass
- Documentation is updated

## 📧 Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ using FastAPI, React, FinBERT, spaCy, and Benepar**
