"use client";

import { useActionState, useId } from "react";
import { submitEnquiry, type EnquiryField, type EnquiryState } from "@/app/actions/enquiry";
import { enquiry } from "@/content/home";

const initialState: EnquiryState = { status: "idle", message: "", fieldErrors: {}, values: {} };

const inputClass =
  "h-[3.125rem] w-full rounded-xl border-[1.5px] border-sage-deep bg-cream px-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] focus:border-green focus:shadow-[0_0_0_4px_#D5E3D2] aria-[invalid=true]:border-[#A23B2A]";

export function EnquiryForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const formId = useId();

  const fieldProps = (field: EnquiryField) => {
    const error = state.fieldErrors[field];
    return {
      id: `${formId}-${field}`,
      name: field,
      defaultValue: state.values[field] ?? "",
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${formId}-${field}-error` : undefined,
    };
  };

  const errorText = (field: EnquiryField) =>
    state.fieldErrors[field] ? (
      <span id={`${formId}-${field}-error`} className="text-sm font-medium text-[#A23B2A]">
        {state.fieldErrors[field]}
      </span>
    ) : null;

  if (state.status === "success") {
    return (
      <div role="status" className="flex animate-rise flex-col gap-4 rounded-[1.75rem] bg-white p-10 shadow-[0_40px_80px_-40px_rgba(24,59,42,0.5)]">
        <p className="font-serif text-4xl text-forest">Thank you.</p>
        <p className="text-lg text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      key={state.status === "error" ? state.message + JSON.stringify(state.values) : "form"}
      action={formAction}
      noValidate
      aria-labelledby={`${formId}-title`}
      className="grid gap-[1.125rem] rounded-[1.75rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(24,59,42,0.5)] sm:grid-cols-2 md:p-10"
    >
      <div className="sm:col-span-2">
        <h3 id={`${formId}-title`} className="font-serif text-4xl text-forest">
          {enquiry.formTitle}
        </h3>
        <p className="mt-1 text-muted">{enquiry.formIntro}</p>
      </div>

      <label htmlFor={`${formId}-name`} className="flex flex-col gap-1.5 text-sm font-semibold text-muted">
        Full Name *
        <input {...fieldProps("name")} type="text" autoComplete="name" required maxLength={80} className={inputClass} />
        {errorText("name")}
      </label>

      <label htmlFor={`${formId}-phone`} className="flex flex-col gap-1.5 text-sm font-semibold text-muted">
        Phone Number *
        <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" required maxLength={16} className={inputClass} />
        {errorText("phone")}
      </label>

      <label htmlFor={`${formId}-email`} className="flex flex-col gap-1.5 text-sm font-semibold text-muted">
        Email Address *
        <input {...fieldProps("email")} type="email" autoComplete="email" required maxLength={120} className={inputClass} />
        {errorText("email")}
      </label>

      <label htmlFor={`${formId}-configuration`} className="flex flex-col gap-1.5 text-sm font-semibold text-muted">
        Preferred Configuration
        <select {...fieldProps("configuration")} className={inputClass}>
          <option value="">Select</option>
          {enquiry.configurations.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errorText("configuration")}
      </label>

      <label htmlFor={`${formId}-contactTime`} className="flex flex-col gap-1.5 text-sm font-semibold text-muted sm:col-span-2">
        Preferred Time to Connect
        <select {...fieldProps("contactTime")} className={inputClass}>
          <option value="">Any time</option>
          {enquiry.contactTimes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errorText("contactTime")}
      </label>

      {/* Honeypot for bots; hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" disabled={pending} className="btn btn-fill sm:col-span-2">
        {pending ? "Sending…" : enquiry.submitLabel} <span aria-hidden="true">→</span>
      </button>

      <p aria-live="polite" className="text-sm sm:col-span-2">
        {state.status === "error" ? <span className="font-medium text-[#A23B2A]">{state.message}</span> : <span className="text-subtle">{enquiry.privacyNote}</span>}
      </p>
    </form>
  );
}
