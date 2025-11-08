import re
import unicodedata
from spacy.tokens import Doc

def normalize_text(text: str) -> str:
    """Normalize text by removing unicode artifacts"""
    return unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("utf-8", "ignore")

def clean_for_benepar(text: str) -> str:
    """Clean text for Benepar parsing"""
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"\[[^\]]+\]", "", text)
    text = re.sub(r"[^a-zA-Z0-9\s,.''%-]", " ", text)
    text = text.replace("–", "-").replace("\xa0", " ")
    text = re.sub(r"\s+", " ", text).strip()
    return text[:700]

def safe_parse(text: str, nlp):
    """Safely parse text with fallback strategies"""
    try:
        return nlp(text)
    except Exception:
        text = clean_for_benepar(text)
        try:
            return nlp(text)
        except Exception:
            text = " ".join(text.split()[:100])
            try:
                return nlp(text)
            except Exception:
                return None

def benepar_split(doc: Doc):
    """Split document into clauses using Benepar constituents"""
    split_indices = []
    for sentence in doc.sents:
        can_split = False
        for constituent in sentence._.constituents:
            if "S" in constituent._.labels and constituent._.parent == sentence:
                split_indices.append((constituent.start, constituent.end))
                can_split = True
        if not can_split:
            split_indices.append((sentence.start, sentence.end))
    return split_indices

def get_sentence_fallback(doc, entity):
    """Get sentence boundaries as fallback"""
    for sent in doc.sents:
        if sent.start <= entity.start and sent.end >= entity.end:
            return (sent.start, sent.end)
    return None

def entity_level_context(doc: Doc):
    """Extract entity-level contexts with masking"""
    split_indices = benepar_split(doc)
    contexts = []

    for ent in doc.ents:
        if ent.label_ not in ["ORG", "PRODUCT"]:
            continue

        matched = None
        for start, end in split_indices:
            if ent.start >= start and ent.end <= end:
                matched = (start, end)
                source = "benepar_clause"
                break
        
        if not matched:
            sent_indices = get_sentence_fallback(doc, ent)
            if sent_indices:
                matched = sent_indices
                source = "sentence"

        if matched:
            clause_text = doc[matched[0]:matched[1]].text
            # Mask the entity in the clause with "_ORG_"
            pattern = re.escape(ent.text)
            clause_text = re.sub(pattern, "_ORG_", clause_text, flags=re.IGNORECASE)

            contexts.append({
                "entity": ent.text,
                "label": ent.label_,
                "context_span": matched,
                "context_text": clause_text,
                "context_source": source
            })
    
    return contexts
