# SupportIQ – AI Customer Support Ticket Intelligence

An AI-powered customer support intelligence platform that automatically classifies support tickets, predicts their priority, and recommends the appropriate support department using Natural Language Processing (NLP) and Machine Learning.

## Project Overview

SupportIQ helps support teams organize incoming customer tickets by predicting three important attributes:

- **Ticket Type:** Incident, Request, Problem, or Change.
- **Ticket Priority:** Low, Medium, or High.
- **Support Queue:** The most appropriate support department.

The application combines a fine-tuned XLM-RoBERTa model with traditional machine learning models and provides predictions through a FastAPI backend and React-based web interface.

## Key Features

- Automated ticket classification.
- Intelligent priority prediction.
- Support department routing.
- Interactive dashboard.
- Prediction history.
- Search and priority filtering.
- CSV export of prediction history.
- Analytics and visualizations.
- REST API integration.
- Responsive React frontend.
- Browser-based prediction history using localStorage.

## Technology Stack

| Component | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| NLP | Hugging Face Transformers |
| Deep Learning | PyTorch |
| Machine Learning | Scikit-learn |
| Feature Extraction | TF-IDF |
| Classification | LinearSVC |
| Type Prediction | XLM-RoBERTa |
| Backend | FastAPI |
| API Server | Uvicorn |
| Frontend | React, Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | Lucide React |
| Model Serialization | Joblib |

## Machine Learning Architecture

SupportIQ uses three separately selected models.

| Prediction Task | Final Model |
|---|---|
| Ticket Type | XLM-RoBERTa |
| Ticket Priority | TF-IDF (1–3 n-grams) + LinearSVC |
| Support Queue | TF-IDF (1–3 n-grams) + LinearSVC |

The input text combines the ticket subject and description.

### Model Evaluation

Final held-out test-set results:

| Prediction Task | Accuracy | Macro F1 |
|---|---:|---:|
| Ticket Type | 84.17% | 85.77% |
| Priority | 61.06% | 59.79% |
| Support Queue | 56.73% | 56.57% |

Macro F1 is included to help evaluate performance across classes, including less frequent categories.

**Important:** Priority and queue predictions have moderate performance. Predictions should be treated as decision support and reviewed by human support staff when necessary.

## Dataset

The project uses the Customer Support Tickets dataset by Tobi Bueck, obtained from Hugging Face.

- Total records: 28,587
- Languages: English and German
- Original columns: 16
- Input features: Ticket subject and body
- Prediction targets: Type, Priority, Queue

### Data Splitting

The dataset was divided into three independent subsets:

| Dataset | Records |
|---|---:|
| Training | 20,010 |
| Validation | 4,288 |
| Testing | 4,289 |

The split used queue-based stratification with a fixed random state of 42.

The test dataset was reserved for final model evaluation.

### Dataset License

The dataset is distributed under the CC BY-NC 4.0 license. Attribution is required, and commercial use is restricted unless appropriate permission is obtained.

## Project Structure

```text
Customer-Support-Ticket-Intelligence/
│
├── data/
│   ├── raw/
│   └── processed/
│       ├── processed_tickets.csv
│       └── splits/
│
├── models/
│   ├── xlmr_final_type/
│   ├── tfidf_vectorizer_1_3.joblib
│   ├── priority_linear_svc.joblib
│   └── queue_linear_svc.joblib
│
├── notebooks/
│   ├── 01_dataset_inspection.ipynb
│   ├── 02_data_preprocessing.ipynb
│   ├── 03_data_splitting.ipynb
│   ├── 04_model_development.ipynb
│   ├── inference.py
│   ├── api.py
│   └── app.py
│
├── frontend/
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── App.jsx
│       │   ├── main.jsx
│       │   └── index.css
│       ├── package.json
│       └── vite.config.js
│
├── reports/
├── requirements.txt
└── readme.md
```

## Installation and Setup

### Prerequisites

- Python 3.10 or compatible version for the installed dependencies.
- Node.js and npm.
- Git.
- Sufficient memory to load the XLM-RoBERTa model.

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Customer-Support-Ticket-Intelligence
```

### 2. Create and Activate Python Environment

On Windows CMD:

```cmd
python -m venv myvenv
myvenv\Scripts\activate
```

### 3. Install Backend Dependencies

```cmd
pip install -r requirements.txt
```

### 4. Start the FastAPI Backend

Open a terminal in the project root:

```cmd
cd notebooks
uvicorn api:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 5. Install Frontend Dependencies

Open a second terminal in the project root:

```cmd
cd frontend\frontend
npm install
```

### 6. Start the React Frontend

```cmd
npm run dev
```

Frontend URL:

`http://localhost:5173`

Make sure the FastAPI backend is running before submitting tickets for prediction.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend information |
| GET | `/health` | Model health status |
| POST | `/predict` | Predict ticket attributes |

### Prediction Request

```json
{
  "subject": "Unable to access my account",
  "body": "I cannot log in to my account despite entering the correct password."
}
```

### Prediction Response

```json
{
  "type": "Incident",
  "priority": "high",
  "queue": "Technical Support"
}
```

The response above is an illustrative example.

## Frontend Pages

1. **Dashboard:** Overview of prediction activity and AI models.
2. **Ticket Analysis:** Submit a support ticket and receive predictions.
3. **Prediction History:** Search, filter, review, and export predictions.
4. **Analytics:** Visualize prediction history through charts.

Prediction history is currently stored in the browser's localStorage. It is not yet connected to a persistent database.

## Current Limitations

- Priority and support queue predictions require further improvement.
- The dataset contains class imbalance.
- Dataset characteristics may not fully represent real production support traffic.
- Prediction history is browser-specific and does not synchronize between users or devices.
- Search, notification, and settings controls are currently visual placeholders.
- The application has not yet been deployed as a production cloud service.

## Future Enhancements

- Persistent database integration.
- User authentication and role-based access.
- Confidence calibration and prediction explainability.
- Human feedback and model monitoring.
- Production cloud deployment.
- Improved multilingual evaluation.
- Integration with real customer support platforms.

## Project Objective

The primary objective of SupportIQ is to demonstrate how NLP and machine learning can assist customer support teams by automating ticket classification, prioritization, and routing.

The platform is designed as a decision-support system that helps improve ticket organization and operational efficiency while keeping human support staff involved in important decisions.

## Author

**Karthik**

B.Tech – Information Technology

Project Category: Data Science / Natural Language Processing (NLP)
