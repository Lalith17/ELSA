import spacy
import benepar
from transformers import AutoModelForSequenceClassification, AutoTokenizer, pipeline
from app.config.settings import settings
from app.services.text_processor import normalize_text, safe_parse, entity_level_context
from difflib import SequenceMatcher
import json

class ELSAService:
    def __init__(self):
        self.nlp = None
        self.sentiment_analyzer = None
        self._load_models()
    
    def _load_models(self):
        """Load spaCy, Benepar, and FinBERT models on startup"""
        print("Loading spaCy model...")
        self.nlp = spacy.load(settings.SPACY_MODEL)
        
        print("Loading Benepar...")
        self.nlp.add_pipe("benepar", config={"model": settings.BENEPAR_MODEL})
        
        print("Loading FinBERT model...")
        tokenizer = AutoTokenizer.from_pretrained(settings.MODEL_DIR)
        model = AutoModelForSequenceClassification.from_pretrained(settings.MODEL_DIR)
        self.sentiment_analyzer = pipeline("sentiment-analysis", model=model, tokenizer=tokenizer)
        
        print("All models loaded successfully!")
    
    def analyze_text(self, text: str):
        """Analyze text and return entity-level sentiments"""
        text = normalize_text(text)
        doc = safe_parse(text, self.nlp)
        
        if doc is None:
            return []
        
        contexts = entity_level_context(doc)
        results = []
        
        for c in contexts:
            sentiment_result = self.sentiment_analyzer(c["context_text"])[0]
            
            # Apply threshold for neutral classification
            if sentiment_result["score"] < settings.SENTIMENT_THRESHOLD:
                sentiment = "NEUTRAL"
                confidence = sentiment_result["score"]
            else:
                sentiment = sentiment_result["label"].upper()
                confidence = sentiment_result["score"]
            
            results.append({
                "entity": c["entity"],
                "label": c["label"],
                "sentiment": sentiment,
                "confidence": round(confidence, 4),
                "context": c["context_text"],
                "context_source": c["context_source"]
            })
        
        return results
    
    def evaluate_dataset(self, dataset):
        """Evaluate ELSA model on a dataset"""
        TP_entities = FP_entities = FN_entities = 0
        matched_entities = correct_sentiments = 0
        end_to_end_correct = 0
        total_gold = 0
        skipped = 0
        total_predicted = 0
        
        for item in dataset:
            text = normalize_text(item["content"])
            gold_annotations = item["annotations"]
            gold_entities = [ann["value"] for ann in gold_annotations]
            
            doc = safe_parse(text, self.nlp)
            if doc is None:
                skipped += 1
                continue
            
            contexts = entity_level_context(doc)
            predicted_entities = []
            
            for c in contexts:
                result = self.sentiment_analyzer(c["context_text"])[0]
                predicted_entities.append({
                    "entity": c["entity"],
                    "sentiment": "NEUTRAL" if result["score"] < settings.SENTIMENT_THRESHOLD else result["label"].upper()
                })
            
            total_predicted += len(predicted_entities)
            
            # NER Metrics
            for p in predicted_entities:
                if any(self._fuzzy_match(p["entity"], g) for g in gold_entities):
                    TP_entities += 1
                else:
                    FP_entities += 1
            
            for g in gold_entities:
                if not any(self._fuzzy_match(g, p["entity"]) for p in predicted_entities):
                    FN_entities += 1
            
            # Sentiment Metrics
            for p in predicted_entities:
                match = next((g for g in gold_annotations if self._fuzzy_match(p["entity"], g["value"])), None)
                if match:
                    matched_entities += 1
                    if p["sentiment"].lower() == match["label"].lower():
                        correct_sentiments += 1
                        end_to_end_correct += 1
            
            total_gold += len(gold_entities)
        
        # Compute metrics
        ner_precision = TP_entities / (TP_entities + FP_entities + 1e-6)
        ner_recall = TP_entities / (TP_entities + FN_entities + 1e-6)
        ner_f1 = 2 * ner_precision * ner_recall / (ner_precision + ner_recall + 1e-6)
        sentiment_acc = correct_sentiments / (matched_entities + 1e-6)
        end_to_end_acc = end_to_end_correct / (total_gold + 1e-6)
        
        return {
            "ner_precision": round(ner_precision, 4),
            "ner_recall": round(ner_recall, 4),
            "ner_f1": round(ner_f1, 4),
            "sentiment_accuracy": round(sentiment_acc, 4),
            "end_to_end_accuracy": round(end_to_end_acc, 4),
            "total_gold_entities": total_gold,
            "total_predicted_entities": total_predicted,
            "correctly_matched": end_to_end_correct,
            "skipped_items": skipped
        }
    
    @staticmethod
    def _fuzzy_match(a, b, threshold=0.8):
        """Fuzzy string matching"""
        return SequenceMatcher(None, a.lower(), b.lower()).ratio() > threshold

# Global instance
elsa_service = None

def get_elsa_service():
    """Get or create ELSA service instance"""
    global elsa_service
    if elsa_service is None:
        elsa_service = ELSAService()
    return elsa_service
