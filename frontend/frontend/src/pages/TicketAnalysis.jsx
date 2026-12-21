
import { useState } from "react";

import {
  Sparkles,
  RotateCcw,
  FileText,
  AlertCircle,
  CheckCircle2,
  Loader2,
  BrainCircuit,
  ShieldCheck,
  ArrowRight,
  Zap,
  ClipboardCheck,
} from "lucide-react";

import PredictionCard from "../components/PredictionCard";

const API_URL = "http://127.0.0.1:8000/predict";

export default function TicketAnalysis({ onPrediction }) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyse = async (event) => {
    event.preventDefault();

    if (!subject.trim() || !body.trim()) {
      setError("Please enter both ticket subject and description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject: subject.trim(),
          body: body.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.detail || "Unable to analyse the ticket."
        );
      }

      const data = await response.json();

      setResult(data);

      onPrediction({
        Time: new Date().toLocaleString(),
        Subject: subject.trim(),
        Type: data.type,
        Priority: data.priority,
        Queue: data.queue,
      });

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the API. Please check whether FastAPI is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubject("");
    setBody("");
    setResult(null);
    setError("");
  };

  const models = [
    { name: "Ticket Classification", model: "XLM-RoBERTa", tag: "Deep Learning" },
    { name: "Priority Prediction", model: "TF-IDF + LinearSVC", tag: "Machine Learning" },
    { name: "Support Routing", model: "TF-IDF + LinearSVC", tag: "Machine Learning" },
  ];

  return (
    <div className="space-y-8">

      {/* Page introduction */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-7 text-white shadow-xl sm:p-9">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-12 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
            <Sparkles size={14} />
            INTELLIGENT TICKET PROCESSING
          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Analyse Customer Tickets
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
            Transform unstructured customer messages into actionable
            support intelligence with automated classification,
            priority prediction and intelligent routing.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-300">
            <span className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
              <BrainCircuit size={15} /> NLP Powered
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
              <Zap size={15} /> Automated Analysis
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
              <ShieldCheck size={15} /> Human Verified
            </span>
          </div>
        </div>

        <div className="absolute bottom-5 right-8 hidden opacity-20 lg:block">
          <BrainCircuit size={145} strokeWidth={0.8} />
        </div>
      </div>

      {/* Main content */}
      <div className="grid items-start gap-6 xl:grid-cols-3">

        {/* Ticket form */}
        <div className="xl:col-span-2">
          <form
            onSubmit={handleAnalyse}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <FileText size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Ticket Information
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Enter the customer request details.
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                * Required
              </span>
            </div>

            <div className="space-y-6 p-6">

              {/* Subject */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">
                    Ticket Subject <span className="text-red-500">*</span>
                  </label>
                  <span className="text-xs text-slate-400">
                    {subject.length}/1000
                  </span>
                </div>

                <input
                  type="text"
                  maxLength={1000}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="e.g. Unable to access my account"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              {/* Description */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">
                    Ticket Description <span className="text-red-500">*</span>
                  </label>
                  <span className="text-xs text-slate-400">
                    {body.length}/10000
                  </span>
                </div>

                <textarea
                  rows={9}
                  maxLength={10000}
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder="Describe the customer's issue, request or concern in detail..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Include relevant details to help the models analyse the ticket.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Analysing Ticket...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Analyse Ticket
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  <RotateCcw size={17} />
                  Reset
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Model information */}
        <div className="space-y-5">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <BrainCircuit size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    AI Model Pipeline
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Three prediction tasks
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                Active
              </span>
            </div>

            <div className="space-y-3">
              {models.map((item, index) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50/40"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-600 shadow-sm">
                      0{index + 1}
                    </span>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.name}
                    </p>
                  </div>
                  <p className="ml-9 mt-2 text-xs font-medium text-slate-600">
                    {item.model}
                  </p>
                  <p className="ml-9 mt-1 text-[11px] text-slate-400">
                    {item.tag}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-center gap-2 text-amber-800">
              <ShieldCheck size={19} />
              <h3 className="font-bold">Human-in-the-Loop</h3>
            </div>
            <p className="mt-2 text-sm leading-6 text-amber-800/80">
              AI predictions are decision-support recommendations.
              Support agents should review the results before final ticket assignment.
            </p>
          </div>

        </div>
      </div>

      {/* Results */}
      {result && (
        <section className="space-y-5">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Prediction Results
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Your ticket analysis has been completed.
                </p>
              </div>
            </div>

            <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 size={14} />
              Analysis Complete
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <PredictionCard type="type" value={result.type} />
            <PredictionCard type="priority" value={result.priority} />
            <PredictionCard type="queue" value={result.queue} />
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <ClipboardCheck size={21} className="mt-0.5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold text-amber-900">
                Human review recommended
              </p>
              <p className="mt-1 text-sm leading-6 text-amber-800/80">
                Verify the predicted ticket type, priority and support queue
                before making the final routing decision.
              </p>
            </div>
          </div>

        </section>
      )}

    </div>
  );
}
