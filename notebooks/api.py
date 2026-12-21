from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from inference import predict_ticket


# ==========================================
# 1. CREATE FASTAPI APPLICATION
# ==========================================

app = FastAPI(
    title="Customer Support Ticket Intelligence API",
    description=(
        "Predict ticket type, priority and support queue "
        "using trained NLP and Machine Learning models."
    ),
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# 2. INPUT SCHEMA
# ==========================================

class TicketRequest(BaseModel):

    subject: str = Field(
        ...,
        min_length=1,
        max_length=1000,
        description="Customer support ticket subject"
    )

    body: str = Field(
        ...,
        min_length=1,
        max_length=10000,
        description="Customer support ticket description"
    )


# ==========================================
# 3. OUTPUT SCHEMA
# ==========================================

class TicketResponse(BaseModel):

    type: str
    priority: str
    queue: str


# ==========================================
# 4. ROOT ENDPOINT
# ==========================================

@app.get("/")
def home():

    return {
        "message": "Customer Support Ticket Intelligence API",
        "status": "running",
        "docs": "/docs"
    }


# ==========================================
# 5. HEALTH CHECK
# ==========================================

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "models": {
            "type": "XLM-RoBERTa",
            "priority": "TF-IDF + LinearSVC",
            "queue": "TF-IDF + LinearSVC"
        }
    }


# ==========================================
# 6. TICKET PREDICTION ENDPOINT
# ==========================================

@app.post(
    "/predict",
    response_model=TicketResponse
)
def predict(request: TicketRequest):

    try:

        result = predict_ticket(
            subject=request.subject,
            body=request.body
        )

        return result

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="An internal prediction error occurred."
        )
