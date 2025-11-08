from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import analysis
from app.config.settings import settings
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Load models
    print("Starting ELSA API...")
    from app.services.elsa_service import get_elsa_service
    get_elsa_service()  # Initialize models on startup
    print("ELSA API ready!")
    yield
    # Shutdown
    print("Shutting down ELSA API...")

app = FastAPI(
    title="ELSA API",
    description="Entity-Level Sentiment Analysis with FinBERT",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(analysis.router, prefix="/api", tags=["Analysis"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to ELSA API",
        "version": "1.0.0",
        "docs": "/docs"
    }
