
import streamlit as st
import requests
import pandas as pd
from datetime import datetime

# --------------------------------
# PAGE CONFIGURATION
# --------------------------------

st.set_page_config(
    page_title="Support Intelligence",
    page_icon="🎫",
    layout="wide"
)

API_URL = "http://127.0.0.1:8000/predict"

# --------------------------------
# SESSION STATE
# --------------------------------

if "history" not in st.session_state:
    st.session_state.history = []

# --------------------------------
# CUSTOM CSS
# --------------------------------

st.markdown("""
<style>
.main {
    background-color: #f7f9fc;
}

.block-container {
    padding-top: 2rem;
}

.metric-card {
    background-color: white;
    padding: 22px;
    border-radius: 12px;
    border: 1px solid #e5e7eb;
}

.result-label {
    color: #64748b;
    font-size: 14px;
}

.result-value {
    font-size: 22px;
    font-weight: 700;
    color: #172554;
}

</style>
""", unsafe_allow_html=True)

# --------------------------------
# SIDEBAR
# --------------------------------

with st.sidebar:
    st.title("🎫 Support AI")
    st.caption("Customer Support Intelligence")

    st.divider()

    st.markdown("### Navigation")
    st.markdown("🏠 Ticket Analysis")
    st.markdown("📋 Prediction History")

    st.divider()

    st.markdown("### Model Information")
    st.write("**Ticket Type:** XLM-RoBERTa")
    st.write("**Priority:** TF-IDF + LinearSVC")
    st.write("**Queue:** TF-IDF + LinearSVC")

    st.divider()

    st.caption("Version 1.0.0")

# --------------------------------
# MAIN HEADER
# --------------------------------

st.title("Customer Support Intelligence Dashboard")

st.write(
    "Analyse customer support tickets and generate "
    "AI-powered classification and routing recommendations."
)

st.divider()

# --------------------------------
# TICKET INPUT
# --------------------------------

st.subheader("🎫 New Support Ticket")

with st.container(border=True):

    subject = st.text_input(
        "Ticket Subject",
        placeholder="Enter the ticket subject..."
    )

    body = st.text_area(
        "Ticket Description",
        placeholder="Describe the customer's issue or request...",
        height=160
    )

    analyse = st.button(
        "Analyse Ticket",
        type="primary",
        use_container_width=True
    )

# --------------------------------
# PREDICTION
# --------------------------------

if analyse:

    if not subject.strip() or not body.strip():
        st.warning("Please enter both subject and description.")

    else:

        try:
            with st.spinner("AI models are analysing the ticket..."):

                response = requests.post(
                    API_URL,
                    json={
                        "subject": subject,
                        "body": body
                    },
                    timeout=120
                )

                response.raise_for_status()
                result = response.json()

            # Save prediction history
            record = {
                "Time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                "Subject": subject,
                "Type": result["type"],
                "Priority": result["priority"],
                "Queue": result["queue"]
            }

            st.session_state.history.insert(0, record)

            # --------------------------------
            # RESULTS
            # --------------------------------

            st.success("Ticket analysis completed successfully!")

            st.subheader("📊 Prediction Results")

            col1, col2, col3 = st.columns(3)

            with col1:
                with st.container(border=True):
                    st.caption("TICKET TYPE")
                    st.subheader(result["type"])
                    st.caption("XLM-RoBERTa")

            with col2:
                with st.container(border=True):
                    st.caption("PRIORITY")

                    priority = result["priority"].lower()

                    if priority == "high":
                        st.error("🔴 HIGH")
                    elif priority == "medium":
                        st.warning("🟡 MEDIUM")
                    else:
                        st.success("🟢 LOW")

                    st.caption("TF-IDF + LinearSVC")

            with col3:
                with st.container(border=True):
                    st.caption("SUPPORT QUEUE")
                    st.subheader(result["queue"])
                    st.caption("TF-IDF + LinearSVC")

            st.divider()

            st.info(
                "Human Review Required: These are AI-generated "
                "recommendations. A support agent should verify "
                "the predictions before final ticket assignment."
            )

        except requests.exceptions.ConnectionError:
            st.error(
                "Cannot connect to FastAPI. "
                "Please check whether the backend is running."
            )

        except requests.exceptions.RequestException as error:
            st.error(f"Prediction request failed: {error}")

# --------------------------------
# PREDICTION HISTORY
# --------------------------------

st.divider()

st.subheader("📋 Prediction History")

history = st.session_state.history

if history:

    st.write(f"Total predictions: **{len(history)}**")

    history_df = pd.DataFrame(history)

    st.dataframe(
        history_df,
        use_container_width=True,
        hide_index=True
    )

    st.download_button(
    label="📥 Download Prediction History",
    data=history_df.to_csv(index=False).encode("utf-8"),
    file_name="ticket_prediction_history.csv",
    mime="text/csv",
    use_container_width=True
    )

    if st.button("Clear Prediction History"):
        st.session_state.history = []
        st.rerun()

else:
    st.caption("No prediction history available yet.")

# --------------------------------
# FOOTER
# --------------------------------

st.divider()

st.caption(
    "Customer Support Ticket Intelligence | "
    "Powered by NLP, XLM-RoBERTa and Machine Learning"
)
