from fastapi import APIRouter, HTTPException, UploadFile, File
from app.models.schemas import (
    TextAnalysisRequest, 
    TextAnalysisResponse, 
    DatasetEvaluationResponse,
    EntityResult,
    EvaluationMetrics
)
from app.services.elsa_service import get_elsa_service
import json

router = APIRouter()

@router.post("/analyze-text", response_model=TextAnalysisResponse)
async def analyze_text(request: TextAnalysisRequest):
    """
    Analyze text and return entity-level sentiment analysis
    """
    try:
        service = get_elsa_service()
        results = service.analyze_text(request.text)
        
        entities = [EntityResult(**result) for result in results]
        
        return TextAnalysisResponse(
            entities=entities,
            total_entities=len(entities)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@router.post("/evaluate-dataset", response_model=DatasetEvaluationResponse)
async def evaluate_dataset(file: UploadFile = File(...)):
    """
    Evaluate ELSA model on an uploaded JSON dataset
    """
    try:
        # Read and parse JSON file
        content = await file.read()
        dataset = json.loads(content)
        
        # Validate dataset format
        if not isinstance(dataset, list):
            raise HTTPException(status_code=400, detail="Dataset must be a JSON array")
        
        # Run evaluation
        service = get_elsa_service()
        metrics = service.evaluate_dataset(dataset)
        
        return DatasetEvaluationResponse(
            metrics=EvaluationMetrics(**metrics),
            message=f"Evaluation completed on {len(dataset)} items"
        )
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON file")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Evaluation failed: {str(e)}")

@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "ELSA API"}
