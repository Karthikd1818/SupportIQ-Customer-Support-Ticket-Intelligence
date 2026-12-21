from huggingface_hub import snapshot_download
from pathlib import Path
import html
import re

import torch
import joblib

from bs4 import BeautifulSoup
from transformers import AutoTokenizer, AutoModelForSequenceClassification


# ==========================================
# 1. PATH CONFIGURATION
# ==========================================

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"

# Hugging Face private model repository
HF_MODEL_REPO = "Karthik02052005/supportiq-xlmr-type"

TYPE_MODEL_DIR = Path(
    snapshot_download(
        repo_id=HF_MODEL_REPO,
        token=True
    )
)

TFIDF_PATH = MODEL_DIR / "tfidf_vectorizer_1_3.joblib"
PRIORITY_MODEL_PATH = MODEL_DIR / "priority_linear_svc.joblib"
QUEUE_MODEL_PATH = MODEL_DIR / "queue_linear_svc.joblib"


# ==========================================
# 2. DEVICE CONFIGURATION
# ==========================================

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)


# ==========================================
# 3. LOAD TRAINED MODELS
# ==========================================

print("Loading trained models...")

# Type model
type_tokenizer = AutoTokenizer.from_pretrained(
    str(TYPE_MODEL_DIR)
)

type_model = AutoModelForSequenceClassification.from_pretrained(
    str(TYPE_MODEL_DIR)
)

type_model.to(DEVICE)
type_model.eval()

# Type label order used during training
TYPE_LABELS = [
    "Change",
    "Incident",
    "Problem",
    "Request"
]

# TF-IDF vectorizer
tfidf_vectorizer = joblib.load(TFIDF_PATH)

# Priority classifier
priority_model = joblib.load(PRIORITY_MODEL_PATH)

# Queue classifier
queue_model = joblib.load(QUEUE_MODEL_PATH)

print("All models loaded successfully!")
print(f"Running on: {DEVICE}")


# ==========================================
# 4. TEXT CLEANING
# ==========================================

def clean_text(text):

    if text is None:
        text = ""

    text = str(text)

    # Remove HTML tags
    text = BeautifulSoup(
        text,
        "html.parser"
    ).get_text(separator=" ")

    # Decode HTML entities
    text = html.unescape(text)

    # Normalize whitespace
    text = re.sub(r"\s+", " ", text).strip()

    return text


def prepare_ticket_text(subject, body):

    subject_clean = clean_text(subject)
    body_clean = clean_text(body)

    # Combine subject and body
    combined_text = f"{subject_clean} {body_clean}".strip()

    if not combined_text:
        raise ValueError(
            "Ticket subject and body cannot both be empty."
        )

    return combined_text


# ==========================================
# 5. TYPE PREDICTION - XLM-R
# ==========================================

def predict_type(text):

    inputs = type_tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=256
    )

    inputs = {
        key: value.to(DEVICE)
        for key, value in inputs.items()
    }

    with torch.no_grad():

        outputs = type_model(**inputs)

        predicted_index = torch.argmax(
            outputs.logits,
            dim=1
        ).item()

    predicted_type = TYPE_LABELS[predicted_index]

    return predicted_type


# ==========================================
# 6. PRIORITY PREDICTION - LINEARSVC
# ==========================================

def predict_priority(vectorized_text):

    prediction = priority_model.predict(
        vectorized_text
    )

    return str(prediction[0])


# ==========================================
# 7. QUEUE PREDICTION - LINEARSVC
# ==========================================

def predict_queue(vectorized_text):

    prediction = queue_model.predict(
        vectorized_text
    )

    return str(prediction[0])


# ==========================================
# 8. UNIFIED PREDICTION FUNCTION
# ==========================================

def predict_ticket(subject, body):

    # Prepare input text
    text = prepare_ticket_text(subject, body)

    # Generate TF-IDF features once
    vectorized_text = tfidf_vectorizer.transform(
        [text]
    )

    # Three predictions
    ticket_type = predict_type(text)

    priority = predict_priority(
        vectorized_text
    )

    queue = predict_queue(
        vectorized_text
    )

    # Final output
    result = {
        "type": ticket_type,
        "priority": priority,
        "queue": queue
    }

    return result


# ==========================================
# 9. SAMPLE TEST
# ==========================================

if __name__ == "__main__":

    sample_subject = "Unable to access my account"

    sample_body = """
    Hello Support Team,

    I am unable to log in to my account.
    The system displays an authentication error
    whenever I try to access it.

    Please help me resolve this issue.
    """

    result = predict_ticket(
        sample_subject,
        sample_body
    )

    print("\n" + "=" * 50)
    print("CUSTOMER SUPPORT TICKET PREDICTION")
    print("=" * 50)

    print(f"Type     : {result['type']}")
    print(f"Priority : {result['priority']}")
    print(f"Queue    : {result['queue']}")

    print("=" * 50)
