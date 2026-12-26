"use client";

import { useState } from "react";

const SINGLE_QUESTIONS = [
  {
    key: "websiteType",
    label: "1. What do you want to build?",
    options: [
      "Portfolio Website",
      "Business Website",
      "E-commerce Website",
      "Custom Web Application",
      "Other",
      "Not Sure",
    ],
  },
  {
    key: "pageCount",
    label: "2. How many pages do you need?",
    options: ["1–3", "4–7", "8–15", "15+", "Not Sure"],
  },
];

const FEATURE_OPTIONS = [
  "Payment Gateway",
  "User Authentication",
  "Admin Dashboard",
  "SEO Optimization",
  "Blog / CMS",
  "Shopping Cart",
  "WhatsApp Integration",
  "Database Integration",
  "API Integration",
  "Not Sure",
];

const BUDGET_OPTIONS = [
  "Below ₹5,000",
  "₹5,000–₹10,000",
  "₹10,000–₹20,000",
  "₹20,000–₹35,000",
  "Above ₹35,000",
  "Flexible",
];

const INITIAL_FORM = {
  websiteType: "",
  pageCount: "",
  features: [],
  budget: "",
  description: "",
};

function chipClass(selected) {
  return `cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-medium transition-all duration-150 ${
    selected
      ? "border-[#016669] bg-[#016669] text-white shadow-[0_4px_12px_rgba(1,102,105,0.22)] hover:border-[#005154] hover:bg-[#005154]"
      : "border-slate-900/15 bg-white/80 text-[#374151] hover:border-[#016669] hover:bg-[#e6f2f2]/70 hover:text-[#016669]"
  }`;
}

function BulletSection({ title, items }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="rounded-2xl border border-slate-900/10 bg-white/75 px-[18px] py-4">
      <h4 className="mb-2.5 text-[13.5px] font-bold text-[#14181f]">{title}</h4>
      <ul className="flex list-none flex-col gap-[7px]">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="relative pl-[18px] text-[13.5px] leading-[1.45] text-[#374151] before:absolute before:left-1 before:font-bold before:text-[#016669] before:content-['•']"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PackageAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [view, setView] = useState("form"); // "form" | "loading" | "result" | "error"
  const [error, setError] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  const toggleFeature = (feature) => {
    setFormData((prev) => {
      if (feature === "Not Sure") {
        return {
          ...prev,
          features: prev.features.includes("Not Sure") ? [] : ["Not Sure"],
        };
      }
      const list = prev.features.filter((f) => f !== "Not Sure");
      const updated = list.includes(feature)
        ? list.filter((f) => f !== feature)
        : [...list, feature];
      return { ...prev, features: updated };
    });
  };

  const submitPlan = async () => {
    if (view === "loading") return;

    if (!formData.websiteType) return setError("Please select what you want to build.");
    if (!formData.pageCount) return setError("Please select how many pages you need.");
    if (!formData.budget) return setError("Please select your approximate budget.");
    if (formData.description.length > 1000) {
      return setError("Project description must be 1000 characters or fewer.");
    }

    setError("");
    setView("loading");

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || "Unable to generate a recommendation right now.");
      }

      setRecommendation(data);
      setView("result");
    } catch (err) {
      setError(
        err?.message || "A network error occurred. Please check your connection and try again."
      );
      setView("error");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitPlan();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Cynbit AI Package Advisor"
        className="fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full border-none bg-[#016669] px-[18px] py-3 text-[13px] font-semibold tracking-[0.01em] text-white animate-[pulseRing_2.8s_infinite] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#005154] hover:shadow-[0_14px_32px_rgba(1,102,105,0.42)] active:translate-y-0 active:scale-[0.98] sm:right-7 sm:bottom-7 sm:px-[22px] sm:py-3.5 sm:text-[14px]"
      >
        <svg
          className="shrink-0 animate-[gentleTwinkle_2.4s_ease-in-out_infinite]"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" fill="currentColor" />
          <path d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z" fill="currentColor" />
        </svg>
        <span>Confused? Let us help</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 backdrop-blur-md animate-[fadeIn_0.22s_ease_forwards] sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="advisor-modal-title"
        >
          <div className="relative flex max-h-[min(88vh,820px)] w-full max-w-[680px] flex-col overflow-hidden rounded-3xl border border-white/65 bg-white/85 shadow-[0_24px_64px_rgba(15,23,42,0.18),0_4px_16px_rgba(1,102,105,0.08)] backdrop-blur-xl animate-[modalSlideUp_0.25s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 bg-white/55 px-5 pt-[18px] pb-3.5 sm:px-7 sm:pt-6 sm:pb-[18px]">
              <div>
                <h2 id="advisor-modal-title" className="mb-1 text-[20px] font-bold text-[#14181f]">
                  Find Your Perfect Website Package
                </h2>
                <p className="text-[13.5px] leading-[1.45] text-[#4b5563]">
                  Tell us about your requirements and we&apos;ll recommend the right package for you.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/80 text-[#4b5563] transition-colors hover:bg-white hover:text-[#14181f]"
                onClick={() => setIsOpen(false)}
                aria-label="Close modal"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 pt-[18px] pb-[22px] sm:px-7 sm:pt-[22px] sm:pb-7">
              {view === "form" && (
                <form className="flex flex-col gap-[22px]" onSubmit={handleSubmit} noValidate>
                  {SINGLE_QUESTIONS.map((q) => (
                    <div key={q.key} className="flex flex-col gap-2.5">
                      <label className="text-[14px] font-semibold text-[#14181f]">{q.label}</label>
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={chipClass(formData[q.key] === opt)}
                            onClick={() => setFormData((prev) => ({ ...prev, [q.key]: opt }))}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[14px] font-semibold text-[#14181f]">
                      3. What features do you need?
                      <span className="ml-1.5 text-[12.5px] font-normal text-[#6b7280]">(Multiple selection)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {FEATURE_OPTIONS.map((feature) => (
                        <button
                          key={feature}
                          type="button"
                          className={chipClass(formData.features.includes(feature))}
                          onClick={() => toggleFeature(feature)}
                        >
                          {feature}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[14px] font-semibold text-[#14181f]">
                      4. What is your approximate budget?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          className={chipClass(formData.budget === budget)}
                          onClick={() => setFormData((prev) => ({ ...prev, budget }))}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label htmlFor="project-description" className="text-[14px] font-semibold text-[#14181f]">
                      5. Describe your project requirements.
                      <span className="ml-1.5 text-[12.5px] font-normal text-[#6b7280]">(Optional)</span>
                    </label>
                    <textarea
                      id="project-description"
                      className="min-h-[92px] w-full resize-y rounded-[14px] border border-slate-900/15 bg-white/85 px-3.5 py-3 text-[13.5px] leading-normal text-[#14181f] transition-all focus:border-[#016669] focus:ring-[3px] focus:ring-[#016669]/15 focus:outline-none"
                      maxLength={1000}
                      placeholder="Share your business goals, target audience, or any specific integrations you have in mind..."
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    />
                    <div className="text-right text-[12px] text-[#6b7280]">
                      {formData.description.length} / 1000 characters
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full border-none bg-[#016669] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.04em] text-white shadow-[0_8px_20px_rgba(1,102,105,0.25)] transition-all duration-200 hover:-translate-y-px hover:bg-[#005154]"
                  >
                    Generate My Plan
                  </button>
                </form>
              )}

              {view === "loading" && (
                <div className="flex flex-col items-center justify-center gap-[18px] px-5 py-14 text-center" aria-live="polite">
                  <div className="h-11 w-11 animate-spin rounded-full border-[3.5px] border-[#016669]/20 border-t-[#016669]" />
                  <p className="text-[16px] font-semibold text-[#14181f]">Generating your personalized plan...</p>
                  <p className="text-[13px] text-[#6b7280]">
                    Analyzing your requirements against Cynbit Technologies&apos; packages.
                  </p>
                </div>
              )}

              {view === "result" && recommendation && (
                <div className="flex flex-col gap-[18px]">
                  <div className="rounded-[18px] border border-[#016669]/20 bg-gradient-to-br from-[#016669]/10 to-white/90 p-5">
                    <span className="mb-2.5 inline-block rounded-full bg-[#016669]/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#016669]">
                      Recommended Package
                    </span>
                    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-[22px] font-extrabold text-[#14181f]">{recommendation.packageName}</h3>
                      <span className="text-[22px] font-extrabold text-[#016669]">{recommendation.packagePriceDisplay}</span>
                    </div>
                    <p className="text-[14px] leading-[1.55] text-[#374151]">{recommendation.reason}</p>
                  </div>

                  <BulletSection title="Included Features" items={recommendation.includedFeatures} />

                  {recommendation.recommendedAddons?.length > 0 && (
                    <div className="rounded-2xl border border-slate-900/10 bg-white/75 px-[18px] py-4">
                      <h4 className="mb-2.5 text-[13.5px] font-bold text-[#14181f]">Recommended Add-ons</h4>
                      {recommendation.recommendedAddons.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-start justify-between gap-3 border-b border-slate-900/5 py-2 text-[13.5px] last:border-b-0 last:pb-0"
                        >
                          <div>
                            <div className="font-semibold text-[#14181f]">{addon.name}</div>
                            <div className="mt-0.5 text-[12.5px] text-[#6b7280]">{addon.description}</div>
                          </div>
                          <div className="whitespace-nowrap font-bold text-[#016669]">{addon.priceDisplay}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#016669] px-5 py-4 text-white">
                    <span className="text-[13.5px] font-semibold opacity-90">Estimated Total Cost</span>
                    <span className="text-[20px] font-extrabold">{recommendation.estimatedTotalDisplay}</span>
                  </div>

                  <div className="rounded-2xl border border-slate-900/10 bg-white/75 px-[18px] py-4">
                    <h4 className="mb-2.5 text-[13.5px] font-bold text-[#14181f]">Budget Compatibility</h4>
                    <p className="text-[14px] leading-[1.55] text-[#374151]">{recommendation.budgetAnalysis}</p>
                  </div>

                  <BulletSection title="Additional Suggestions" items={recommendation.additionalSuggestions} />
                  <BulletSection title="Relevant Limitations" items={recommendation.limitations} />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      className="cursor-pointer rounded-full border border-slate-900/15 bg-white/90 px-5 py-[11px] text-[13px] font-semibold text-[#14181f] transition-colors hover:bg-white"
                      onClick={() => {
                        setError("");
                        setView("form");
                      }}
                    >
                      Edit Requirements
                    </button>
                  </div>

                  <p className="text-center text-[12px] leading-[1.45] text-[#6b7280]">
                    Disclaimer: Pricing and deliverables shown are indicative based on your inputs and are subject to final scope confirmation with Cynbit Technologies.
                  </p>
                </div>
              )}

              {view === "error" && (
                <div className="flex flex-col items-center gap-3.5 px-5 py-9 text-center" role="alert">
                  <h3 className="text-[17px] font-bold text-red-800">Unable to Generate Plan</h3>
                  <p className="max-w-[440px] text-[14px] leading-normal text-[#4b5563]">{error}</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      className="cursor-pointer rounded-full border border-slate-900/15 bg-white/90 px-5 py-[11px] text-[13px] font-semibold text-[#14181f] transition-colors hover:bg-white"
                      onClick={() => {
                        setError("");
                        setView("form");
                      }}
                    >
                      Edit Requirements
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer rounded-full border-none bg-[#016669] px-6 py-[11px] text-[14px] font-bold uppercase tracking-[0.04em] text-white shadow-[0_8px_20px_rgba(1,102,105,0.25)] transition-all duration-200 hover:-translate-y-px hover:bg-[#005154]"
                      onClick={submitPlan}
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
