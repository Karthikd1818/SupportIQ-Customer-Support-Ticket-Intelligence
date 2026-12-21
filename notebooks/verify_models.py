
from pathlib import Path

model_dir = Path("models")

required_files = [
    model_dir / "xlmr_final_type" / "config.json",
    model_dir / "xlmr_final_type" / "model.safetensors",
    model_dir / "tfidf_vectorizer_1_3.joblib",
    model_dir / "priority_linear_svc.joblib",
    model_dir / "queue_linear_svc.joblib",
]

print("=" * 50)
print("MODEL ARTIFACT VERIFICATION")
print("=" * 50)

all_found = True

for file_path in required_files:
    if file_path.exists():
        print(f"[FOUND] {file_path}")
    else:
        print(f"[MISSING] {file_path}")
        all_found = False

print("=" * 50)

if all_found:
    print("SUCCESS: All required model artifacts found!")
else:
    print("ERROR: Some model artifacts are missing.")
