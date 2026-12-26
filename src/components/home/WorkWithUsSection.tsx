"use client";
import { enquiryLink } from "@/lib/contact";

import StudioRibbon from "../StudioRibbon";
import React, { useState } from "react";
import styles from "./WorkWithUsSection.module.css";

import { services } from "@/data/services";

const HELP_AREAS = [...services.map(({ name }) => name), "General Consultation & Custom Request"];

export default function WorkWithUsSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    areaOfHelp: HELP_AREAS[0],
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.section} id="contact">
      {/* Background Top Ambient Radiance */}
      <div className={styles.ambientGlowTop} aria-hidden="true" />

      {/* ─── GrowRev Transition Banner: "Unlock Your Potential" ─── */}
      <div className={styles.potentialBanner}>
        <h2 className={styles.potentialTitle}>
          Unlock Your <span className={styles.potentialGradient}>Potential</span>
        </h2>
        <a href="#contact-form" className={styles.potentialBtn}>
          Get Started Today
        </a>
      </div>

      <div className={styles.container} id="contact-form">
        {/* ─── 2-Column Work With Us Card (GrowRev Signature Layout) ─── */}
        <div className={styles.formCard}>
          <div className={styles.formTopNeon} aria-hidden="true" />

          {/* Card Header Eyebrow */}
          <div className={styles.cardHeaderEyebrow}>
            <div className={styles.laserLineLeft} />
            <span className={styles.eyebrowText}>Work With Us</span>
            <div className={styles.laserLineRight} />
          </div>

          <div className={styles.twoColumnLayout}>
            {/* ─── Left Column: Brand Statement & Biometric Icon ─── */}
            <div className={styles.infoCol}>
              <div className={styles.fingerprintBox}>
                <svg
                  className={styles.fingerScanIcon}
                  viewBox="0 0 60 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="60"
                    height="60"
                    rx="14"
                    fill="#15171E"
                    stroke="rgba(0, 242, 254, 0.35)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M30 14C21.1634 14 14 21.1634 14 30C14 34.4183 15.7909 38.4183 18.6863 41.3137"
                    stroke="#00F2FE"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M41.3137 41.3137C44.2091 38.4183 46 34.4183 46 30C46 21.1634 38.8366 14 30 14"
                    stroke="#00F2FE"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M30 20C24.4772 20 20 24.4772 20 30C20 32.7614 21.1193 35.2614 22.9289 37.0711"
                    stroke="#4FACFE"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M37.0711 37.0711C38.8807 35.2614 40 32.7614 40 30C40 24.4772 35.5228 20 30 20"
                    stroke="#4FACFE"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M30 26C27.7909 26 26 27.7909 26 30V36C26 38.2091 27.7909 40 30 40C32.2091 40 34 38.2091 34 36V30C34 27.7909 32.2091 26 30 26Z"
                    stroke="#9333EA"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="30" cy="30" r="2" fill="#00F2FE" />
                </svg>
              </div>

              <h3 className={styles.infoHeadline}>
                What do you want to grow?
              </h3>

              <p className={styles.infoParagraph}>
                Tell us about your business. We suggest one change to try and show you how to track the result.
              </p>
                <a href={enquiryLink} style={{ alignSelf: "flex-start", marginTop: "1rem", color: "var(--growrev-cyan)", textDecoration: "underline", textUnderlineOffset: "4px" }}>Enquire by Email ↗</a>
            </div>

            {/* ─── Right Column: Interactive Form ─── */}
            <div className={styles.formCol}>
              {success ? (
                <div className={styles.successBanner}>
                  <h4 style={{ color: "#34D399", fontSize: "1.25rem", marginBottom: "0.5rem" }}>
                    Inquiry Received Successfully
                  </h4>
                  <p style={{ margin: 0, color: "#CBD5E1", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    Thank you! Your information has been transmitted directly to our studio. We will review your requirements and respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.formGrid}>
                  {errorMsg && (
                    <div className={styles.errorBanner} role="alert">
                      {errorMsg} <a href={enquiryLink} style={{ textDecoration: "underline" }}>Email us directly</a>
                    </div>
                  )}

                  {/* Row 1: First Name & Last Name */}
                  <div className={styles.rowTwo}>
                    <div className={styles.fieldGroup}>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        placeholder="Your First Name" aria-label="Your First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Your Last Name" aria-label="Your Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={styles.input}
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone Number */}
                  <div className={styles.fieldGroup}>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Your Phone Number" aria-label="Your Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  {/* Row 3: Email Address */}
                  <div className={styles.fieldGroup}>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="Your Email Address" aria-label="Your Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  {/* Row 4: Area of Help */}
                  <div className={styles.fieldGroup}>
                    <select
                      id="areaOfHelp"
                      aria-label="Service you need"
                      name="areaOfHelp"
                      value={formData.areaOfHelp}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      {HELP_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 5: Message Box */}
                  <div className={styles.fieldGroup}>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={3}
                      placeholder="What do you want to make easier?" aria-label="What do you want to make easier?"
                      value={formData.message}
                      onChange={handleChange}
                      className={styles.textarea}
                    />
                  </div>

                  {/* Disclaimer checkbox */}
                  <label className={styles.checkboxLabel}>
                    <input type="checkbox" required defaultChecked className={styles.checkboxInput} />
                    <span>
                      I agree to receive messages about my request.
                    </span>
                  </label>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={styles.submitBtn}
                  >
                    <span>{loading ? "Transmitting..." : "Get Started Today"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <StudioRibbon />
    </section>
  );
}
