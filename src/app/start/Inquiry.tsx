"use client";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useId, useState, KeyboardEvent } from "react";
import StudioHero from "@/components/StudioHero";
import { enquiryEmail, enquiryLink } from "@/lib/contact";
import styles from "./page.module.css";

import Image from "next/image";
import { services } from "@/data/services";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={styles.backLink}>
      ← Back
    </button>
  );
}

export default function Inquiry({ serviceId }: { serviceId?: string }) {
  return (
    <main className={`studio-page ${styles.inquiry}`}>
      <StudioHero
        page="start"
        label="Project review"
        title={<>What would you <span>like to improve?</span></>}
      >
        Tell us your goal below or email us at{" "}
        <a href={enquiryLink} style={{ textDecoration: "underline", overflowWrap: "anywhere" }}>{enquiryEmail}</a>.
      </StudioHero>
      <InquiryForm serviceId={serviceId} />
    </main>
  );
}

export function InquiryForm({ serviceId, scenario, context, onClose }: {
  serviceId?: string;
  scenario?: string;
  context?: string;
  onClose?: () => void;
}) {
  const emailId = useId();
  const timingId = useId();
  const contextId = useId();
  const [includeEstimate, setIncludeEstimate] = useState(false);
  const initial = services.find(s => s.id === serviceId);
  const [timing, setTiming] = useState("");
  const [step, setStep] = useState(initial ? 2 : 1);
  const formRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!context) return;
    const form = formRef.current;
    form?.focus({ preventScroll: true });
    form?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [context, step]);

  const [formData, setFormData] = useState({
    service: initial?.name ?? "",
    currentOperation: "",
    desiredOutcome: "",
    email: "",
    additionalContext: context ?? "",
  });
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = () => {
    setFieldError(null);
    setStep((s) => s + 1);
  };
  const prevStep = () => {
    setFieldError(null);
    setSubmitError(null);
    setStep((s) => s - 1);
  };

  const selected = services.find(s => s.name === formData.service);
  const goalOptions = selected?.goals ?? [];

  const handleSubmit = async () => {
    if (!EMAIL_RE.test(formData.email.trim())) {
      setFieldError("Please enter a valid email address.");
      return;
    }
    setFieldError(null);
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: formData.service,
          currentOperation: formData.currentOperation,
          desiredOutcome: formData.desiredOutcome,
          email: formData.email.trim(),
          additionalContext: [includeEstimate && scenario, timing && "Timing: " + timing, formData.additionalContext].filter(Boolean).join("\n"),
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setSubmitError(data?.error || "We couldn't send your request. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setStep(5);
    } catch {
      setSubmitError("We couldn't reach the server. Check your connection and try again.");
      setIsSubmitting(false);
    }
  };

  const handleEmailKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isSubmitting) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
      <section ref={formRef} tabIndex={context ? -1 : undefined} className={styles.formColumn} aria-label="Project inquiry">
        <div className={styles.progress} aria-live="polite">
          {step < 5 ? <>Step {step} of 4 <progress aria-label="Inquiry progress" value={step} max={4} /></> : "Complete"}
        </div>

        <div className={`${styles.card} animate-fade-up delay-3`}>

          {step === 1 && (
            <div className={styles.stepInner} style={{ animation: "fadeUp 0.4s ease-out" }}>
              <div className={styles.stepHeading}>
                <h2>What do you need?</h2>
              </div>
              <div className={styles.optionList}>
                {services.map(({ name: opt, icon }) => (
                  <button
                    key={opt}
                    type="button"
                    className={styles.optionButton}
                    onClick={() => { if (opt !== formData.service) setFormData({ ...formData, service: opt, currentOperation: "", desiredOutcome: "", additionalContext: "" }); nextStep(); }}
                  >
                    <Image alt="" src={`/services/icon-${icon}.png`} width={46} height={46} />
                    {opt} <ArrowRight size={18} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepInner} style={{ animation: "fadeUp 0.4s ease-out" }}>
              <BackLink onClick={onClose ?? prevStep} />
              <div className={styles.stepHeading}>
                <h2>{selected?.name}</h2>
                <p>{selected?.question}</p>
              </div>
              <textarea
                aria-label="Current operation"
                rows={5}
                placeholder="Describe how things currently work…"
                className={`${styles.field} ${styles.textarea}`}
                value={formData.currentOperation}
                onChange={(e) => setFormData({ ...formData, currentOperation: e.target.value })}
              />
              {fieldError && <p className={styles.fieldError} role="alert">{fieldError}</p>}
              <div className={styles.ctaRow}>
                <button
                  type="button"
                  className="btn-growrev-primary"
                  onClick={() => {
                    if (formData.currentOperation.trim().length < 3) {
                      setFieldError("Please share a little about your current operation.");
                      return;
                    }
                    nextStep();
                  }}
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.stepInner} style={{ animation: "fadeUp 0.4s ease-out" }}>
              <BackLink onClick={prevStep} />
              <div className={styles.stepHeading}>
                <h2>What is your goal?</h2>
                <p>Pick one or tell us in your own words.</p>
              </div>
              {goalOptions.length > 0 && (
                <div className={styles.chipGroup} role="group" aria-label="Suggested outcomes">
                  {goalOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={formData.desiredOutcome === opt}
                      className={styles.chip}
                      onClick={() => setFormData({ ...formData, desiredOutcome: opt })}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
              {goalOptions.length > 0 && <div className={styles.orDivider}>Or describe it yourself</div>}
              <textarea
                aria-label="Desired outcome"
                rows={4}
                placeholder="Describe it in your own words…"
                className={`${styles.field} ${styles.textarea}`}
                value={formData.desiredOutcome}
                onChange={(e) => setFormData({ ...formData, desiredOutcome: e.target.value })}
              />
              {fieldError && <p className={styles.fieldError} role="alert">{fieldError}</p>}
              <div className={styles.ctaRow}>
                <button
                  type="button"
                  className="btn-growrev-primary"
                  onClick={() => {
                    if (formData.desiredOutcome.trim().length < 3) {
                      setFieldError("Please share the outcome you're looking for.");
                      return;
                    }
                    nextStep();
                  }}
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className={styles.stepInner} style={{ animation: "fadeUp 0.4s ease-out" }}>
              <BackLink onClick={prevStep} />
              <div className={styles.stepHeading}>
                <h2>Where do we send your idea?</h2>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor={emailId} className={styles.fieldLabel}>Email — required</label>
                <input
                  id={emailId}
                  type="email"
                  placeholder="founder@company.com"
                  className={styles.field}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onKeyDown={handleEmailKeyDown}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor={timingId} className={styles.fieldLabelOptional}>When would you like to start?</label>
                <select id={timingId} className={styles.field} value={timing} onChange={e => setTiming(e.target.value)}>
                  <option value="">Choose a timeframe (optional)</option>
                  <option>As soon as possible</option>
                  <option>Within a month</option>
                  <option>In one to three months</option>
                  <option>Just exploring</option>
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor={contextId} className={styles.fieldLabelOptional}>
                  Anything else you&rsquo;d like us to understand? (optional)
                </label>
                <textarea
                  id={contextId}
                  rows={3}
                  className={`${styles.field} ${styles.textarea}`}
                  value={formData.additionalContext}
                  onChange={(e) => setFormData({ ...formData, additionalContext: e.target.value })}
                />
              </div>

              {fieldError && <p className={styles.fieldError} role="alert">{fieldError}</p>}
              {submitError && (
                <p className={styles.fieldError} role="alert">
                  {submitError} <a href={enquiryLink} style={{ textDecoration: "underline" }}>Email us directly</a>
                </p>
              )}

              {scenario && (
                <div className={styles.scenario}>
                  <label>
                    <input type="checkbox" checked={includeEstimate} onChange={e => setIncludeEstimate(e.target.checked)} />
                    Include these estimates in my inquiry
                  </label>
                  <p>{scenario}</p>
                </div>
              )}
              <div className={styles.ctaRow}>
                <button
                  type="button"
                  className="btn-growrev-primary"
                  style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? "not-allowed" : "pointer" }}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending Request…" : "Request my review by email →"}
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div style={{ textAlign: "center", animation: "fadeUp 0.4s ease-out" }}>
              <div className={styles.successIcon}>✓</div>
              <h2 style={{ fontSize: "2rem", color: "var(--foreground)", marginBottom: "1rem" }}>Request Received.</h2>
              <p>Thank you. Our team reviews your goal and replies by email.</p>
            </div>
          )}

        </div>
      </section>
  );
}
