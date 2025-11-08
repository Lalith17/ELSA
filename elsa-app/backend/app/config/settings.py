import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Settings:
    # Model settings
    MODEL_DIR: str = os.getenv("MODEL_DIR", "./models/finbert")
    SPACY_MODEL: str = "en_core_web_trf"
    BENEPAR_MODEL: str = "benepar_en3"
    
    # API settings
    API_HOST: str = os.getenv("API_HOST", "localhost")
    API_PORT: int = int(os.getenv("API_PORT", "8000"))
    
    # CORS settings
    CORS_ORIGINS: list = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
    ]
    
    # Sentiment threshold
    SENTIMENT_THRESHOLD: float = 0.8

settings = Settings()
