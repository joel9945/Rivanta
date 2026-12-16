"use client";

import { submitInquiry, type InquiryResult } from "@/app/actions/inquiry";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import React, { useState } from "react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    sector: "Precipitated Silica",
    message: "",
    honeypot: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    try {
      const res = await submitInquiry(formData);
      setResult(res);
      if (res.success) {
        setFormData({
          name: "",
          email: "",
          org: "",
          sector: "Precipitated Silica",
          message: "",
          honeypot: "",
        });
      }
    } catch {
      setResult({
        success: false,
        message:
          "A network error occurred while submitting your inquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result?.success) {
    return (
      <div className="py-12 flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#f0f7f3] text-[#2d7a54] flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="font-sans font-medium text-2xl text-[#13271e]">
          Inquiry Received
        </h3>
        <p className="font-sans text-sm text-[#13271e]/70 max-w-md">
          {result.message} Our team will review your inquiry and follow up directly.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-6 px-6 py-2.5 rounded-xl bg-[#13271e] hover:bg-[#e06425] text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {result && !result.success && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{result.message}</span>
        </div>
      )}

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-honeypot">Do not fill</label>
        <input
          id="contact-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={(e) =>
            setFormData({ ...formData, honeypot: e.target.value })
          }
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/70 mb-1"
          >
            Full Name <span className="text-[#e06425]">*</span>
          </label>
          <input
            id="contact-name"
            required
            type="text"
            placeholder="e.g. Rajesh Sharma"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-4 py-2.5 rounded-xl bg-[#f6f8f6] border text-sm focus:outline-none transition-colors ${
              result?.errors?.name
                ? "border-red-400 focus:border-red-500"
                : "border-[#13271e]/10 focus:border-[#e06425]"
            }`}
          />
          {result?.errors?.name && (
            <span className="text-red-500 font-sans text-[11px] mt-1 block">
              {result.errors.name}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/70 mb-1"
          >
            Corporate Email <span className="text-[#e06425]">*</span>
          </label>
          <input
            id="contact-email"
            required
            type="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className={`w-full px-4 py-2.5 rounded-xl bg-[#f6f8f6] border text-sm focus:outline-none transition-colors ${
              result?.errors?.email
                ? "border-red-400 focus:border-red-500"
                : "border-[#13271e]/10 focus:border-[#e06425]"
            }`}
          />
          {result?.errors?.email && (
            <span className="text-red-500 font-sans text-[11px] mt-1 block">
              {result.errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/70 mb-1"
          >
            Organization / Entity <span className="text-[#e06425]">*</span>
          </label>
          <input
            id="contact-org"
            required
            type="text"
            placeholder="Company or Enterprise Name"
            value={formData.org}
            onChange={(e) => setFormData({ ...formData, org: e.target.value })}
            className={`w-full px-4 py-2.5 rounded-xl bg-[#f6f8f6] border text-sm focus:outline-none transition-colors ${
              result?.errors?.org
                ? "border-red-400 focus:border-red-500"
                : "border-[#13271e]/10 focus:border-[#e06425]"
            }`}
          />
          {result?.errors?.org && (
            <span className="text-red-500 font-sans text-[11px] mt-1 block">
              {result.errors.org}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-sector"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/70 mb-1"
          >
            Engagement Domain
          </label>
          <select
            id="contact-sector"
            value={formData.sector}
            onChange={(e) =>
              setFormData({ ...formData, sector: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl bg-[#f6f8f6] border border-[#13271e]/10 text-sm focus:outline-none focus:border-[#e06425] transition-colors cursor-pointer"
          >
            <option value="Precipitated Silica">Precipitated Silica</option>
            <option value="EDSP / EOCM (Renewable Gas)">EDSP / EOCM (Renewable Gas)</option>
            <option value="Sustainable Aviation Fuels (SAF)">Sustainable Aviation Fuel</option>
            <option value="Feedstock Sourcing & Logistics">Feedstock Sourcing & Logistics</option>
            <option value="Renewable Energy & Infrastructure">Renewable Energy & Infrastructure</option>
            <option value="Strategic Partnerships & Development">Strategic Partnerships & Development</option>
            <option value="General Corporate Engagement">General Corporate Engagement</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/70 mb-1"
        >
          Inquiry Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Please describe your organization, requirements, or areas of potential partnership..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full px-4 py-2.5 rounded-xl bg-[#f6f8f6] border border-[#13271e]/10 text-sm focus:outline-none focus:border-[#e06425] transition-colors resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 rounded-xl bg-[#132c21] hover:bg-[#e06425] disabled:opacity-60 text-white font-mono text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Business Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
