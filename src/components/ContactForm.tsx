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
      <div className="py-10 space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#e9f2ed] text-[#132c21] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-sans font-medium text-2xl tracking-tight text-[#13271e]">
          Inquiry received
        </h3>
        {result.referenceId && (
          <p className="font-sans text-sm font-medium text-[#e06425]">
            Reference ID: {result.referenceId}
          </p>
        )}
        <p className="font-sans text-sm sm:text-[15px] text-[#13271e]/75 max-w-md leading-relaxed">
          {result.message} Our team will review your message and respond directly.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-2 px-5 py-2.5 rounded-md bg-[#132c21] hover:bg-[#e06425] text-white font-sans text-sm font-medium transition-colors cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {result && !result.success && (
        <div className="p-4 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-sans text-sm font-medium text-[#13271e] mb-1.5"
          >
            Full Name <span className="text-[#e06425]">*</span>
          </label>
          <input
            id="contact-name"
            required
            type="text"
            placeholder="Your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-3.5 py-2.5 rounded-md bg-[#f8f9f7] border text-[15px] text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:ring-1 transition-colors ${
              result?.errors?.name
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "border-[#13271e]/20 hover:border-[#13271e]/40 focus:border-[#132c21] focus:ring-[#132c21]"
            }`}
          />
          {result?.errors?.name && (
            <span className="text-red-600 font-sans text-xs mt-1 block">
              {result.errors.name}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-sans text-sm font-medium text-[#13271e] mb-1.5"
          >
            Work Email <span className="text-[#e06425]">*</span>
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
            className={`w-full px-3.5 py-2.5 rounded-md bg-[#f8f9f7] border text-[15px] text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:ring-1 transition-colors ${
              result?.errors?.email
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "border-[#13271e]/20 hover:border-[#13271e]/40 focus:border-[#132c21] focus:ring-[#132c21]"
            }`}
          />
          {result?.errors?.email && (
            <span className="text-red-600 font-sans text-xs mt-1 block">
              {result.errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-org"
            className="block font-sans text-sm font-medium text-[#13271e] mb-1.5"
          >
            Company or Organization <span className="text-[#e06425]">*</span>
          </label>
          <input
            id="contact-org"
            required
            type="text"
            placeholder="Organization name"
            value={formData.org}
            onChange={(e) => setFormData({ ...formData, org: e.target.value })}
            className={`w-full px-3.5 py-2.5 rounded-md bg-[#f8f9f7] border text-[15px] text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:ring-1 transition-colors ${
              result?.errors?.org
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "border-[#13271e]/20 hover:border-[#13271e]/40 focus:border-[#132c21] focus:ring-[#132c21]"
            }`}
          />
          {result?.errors?.org && (
            <span className="text-red-600 font-sans text-xs mt-1 block">
              {result.errors.org}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-sector"
            className="block font-sans text-sm font-medium text-[#13271e] mb-1.5"
          >
            Business Area
          </label>
          <select
            id="contact-sector"
            value={formData.sector}
            onChange={(e) =>
              setFormData({ ...formData, sector: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-md bg-[#f8f9f7] border border-[#13271e]/20 hover:border-[#13271e]/40 text-[15px] text-[#13271e] focus:outline-none focus:border-[#132c21] focus:ring-1 focus:ring-[#132c21] transition-colors cursor-pointer"
          >
            <option value="Precipitated Silica">Precipitated Silica</option>
            <option value="EDSP / EOCM (Renewable Gas)">EDSP / EOCM (Renewable Gas)</option>
            <option value="Sustainable Aviation Fuels (SAF)">Sustainable Aviation Fuel</option>
            <option value="Feedstock Sourcing & Logistics">Feedstock Sourcing &amp; Logistics</option>
            <option value="Renewable Energy & Infrastructure">Renewable Energy &amp; Infrastructure</option>
            <option value="Strategic Partnerships & Development">Strategic Partnerships &amp; Development</option>
            <option value="General Corporate Engagement">General Corporate</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-sans text-sm font-medium text-[#13271e] mb-1.5"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Please share details of your inquiry or area of interest."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full px-3.5 py-2.5 rounded-md bg-[#f8f9f7] border border-[#13271e]/20 hover:border-[#13271e]/40 text-[15px] text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:border-[#132c21] focus:ring-1 focus:ring-[#132c21] transition-colors resize-none"
        ></textarea>
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#132c21] hover:bg-[#e06425] disabled:opacity-60 text-white font-sans text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e06425]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
