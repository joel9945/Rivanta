"use client";

import { submitInquiry, type InquiryResult } from "@/app/actions/inquiry";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import React, { useState } from "react";

interface ContactFormProps {
  selectedSector?: string;
  onSectorChange?: (sector: string) => void;
}

export default function ContactForm({
  selectedSector,
  onSectorChange,
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [localSector, setLocalSector] = useState("Precipitated Silica");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
    honeypot: "",
  });

  const activeSector = selectedSector ?? localSector;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    try {
      const res = await submitInquiry({
        ...formData,
        sector: activeSector,
      });
      setResult(res);
      if (res.success) {
        setFormData({
          name: "",
          email: "",
          org: "",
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
        <div className="w-14 h-14 rounded-full bg-[#e9f2ed] text-[#132c21] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-sans font-medium text-2xl tracking-tight text-[#13271e]">
          Inquiry Logged With Corporate Desk
        </h3>
        {result.referenceId && (
          <p className="font-mono text-xs uppercase tracking-wider text-[#e06425]">
            Reference ID: {result.referenceId}
          </p>
        )}
        <p className="font-sans text-sm text-[#13271e]/75 max-w-md leading-relaxed">
          {result.message} Our commercial office reviews all institutional enquiries directly.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-4 px-6 py-3 rounded-lg bg-[#132c21] hover:bg-[#e06425] text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {result && !result.success && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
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
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/80 mb-1.5"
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
            className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:ring-1 transition-colors ${
              result?.errors?.name
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "border-[#13271e]/18 hover:border-[#13271e]/35 focus:border-[#132c21] focus:ring-[#132c21]"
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
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/80 mb-1.5"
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
            className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:ring-1 transition-colors ${
              result?.errors?.email
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "border-[#13271e]/18 hover:border-[#13271e]/35 focus:border-[#132c21] focus:ring-[#132c21]"
            }`}
          />
          {result?.errors?.email && (
            <span className="text-red-500 font-sans text-[11px] mt-1 block">
              {result.errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/80 mb-1.5"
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
            className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:ring-1 transition-colors ${
              result?.errors?.org
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "border-[#13271e]/18 hover:border-[#13271e]/35 focus:border-[#132c21] focus:ring-[#132c21]"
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
            className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/80 mb-1.5"
          >
            Engagement Domain
          </label>
          <select
            id="contact-sector"
            value={activeSector}
            onChange={(e) => {
              const nextSector = e.target.value;
              setLocalSector(nextSector);
              onSectorChange?.(nextSector);
            }}
            className="w-full px-4 py-3 rounded-lg bg-white border border-[#13271e]/18 hover:border-[#13271e]/35 text-sm text-[#13271e] focus:outline-none focus:border-[#132c21] focus:ring-1 focus:ring-[#132c21] transition-colors cursor-pointer"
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
          className="block font-mono text-[11px] uppercase tracking-wider text-[#13271e]/80 mb-1.5"
        >
          Inquiry Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Outline your organization profile, commercial requirements, or proposed partnership scope..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full px-4 py-3 rounded-lg bg-white border border-[#13271e]/18 hover:border-[#13271e]/35 text-sm text-[#13271e] placeholder:text-[#13271e]/40 focus:outline-none focus:border-[#132c21] focus:ring-1 focus:ring-[#132c21] transition-colors resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 rounded-lg bg-[#132c21] hover:bg-[#e06425] disabled:opacity-60 text-white font-mono text-xs uppercase tracking-[0.14em] font-medium flex items-center justify-center gap-2.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e06425]"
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
