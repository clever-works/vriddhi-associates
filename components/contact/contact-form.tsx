"use client";

/**
 * The enquiry form in the Contact section.
 *
 * 1. Each field is checked (rules in lib/validation.ts). Errors appear under
 *    the field when the visitor leaves it, and again when they press Submit.
 * 2. When everything is valid, the enquiry is sent to Netlify Forms with tidy
 *    values (full service name, mobile as "+91 98401 97891") and a clear
 *    email subject, so the notification email is easy to read.
 * 3. The form then swaps to the "Message sent" card in form-success.tsx.
 */

import { useState } from "react";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import {
  checkEmail,
  checkMessage,
  checkMobile,
  checkName,
  checkService,
  formatIndianMobile,
  toIndianMobileDigits,
} from "@/lib/validation";
import FormField from "./form-field";
import FormSuccess from "./form-success";

type Status = "idle" | "sending" | "sent" | "error";

type Fields = {
  name: string;
  mobile: string;
  email: string;
  service: string;
  message: string;
};

const emptyFields: Fields = { name: "", mobile: "", email: "", service: "", message: "" };

const checks: Record<keyof Fields, (value: string) => string> = {
  name: checkName,
  mobile: checkMobile,
  email: checkEmail,
  service: checkService,
  message: checkMessage,
};

/** Turns form fields into the URL-encoded body Netlify Forms expects. */
function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Partial<Fields>>({});

  // Update a field; if it is already showing an error, re-check as they type
  const update = (field: keyof Fields, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: checks[field](value) }));
  };

  // Check a field when the visitor leaves it (only once they've typed something)
  const checkOnLeave = (field: keyof Fields) => {
    if (values[field]) setErrors((e) => ({ ...e, [field]: checks[field](values[field]) }));
  };

  // Props shared by every input: value, change/leave handlers and error wiring
  const fieldProps = (field: keyof Fields) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      update(field, e.target.value),
    onBlur: () => checkOnLeave(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Check every field; stop and jump to the first problem if any
    const found = Object.fromEntries(
      (Object.keys(checks) as (keyof Fields)[]).map((f) => [f, checks[f](values[f])])
    ) as Fields;
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Fields)[]).find((f) => found[f]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const serviceName = services.find((s) => s.id === values.service)?.title ?? values.service;
    const name = values.name.trim();
    const honeypot = (e.currentTarget.elements.namedItem("bot-field") as HTMLInputElement)?.value ?? "";

    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "contact",
          "bot-field": honeypot,
          subject: `New enquiry: ${serviceName} from ${name}`,
          name,
          mobile: formatIndianMobile(toIndianMobileDigits(values.mobile)),
          email: values.email.trim().toLowerCase(),
          service: serviceName,
          message: values.message.trim(),
        }),
      });

      if (res.ok) {
        setStatus("sent");
        setValues(emptyFields);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <FormSuccess />;

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(20,33,61,0.45)] sm:p-8"
    >
      {/* Required so Netlify's build bot can detect this form in the static HTML */}
      <input type="hidden" name="form-name" value="contact" />
      {/* Sets the subject line of Netlify's notification email (filled in on submit) */}
      <input type="hidden" name="subject" data-remove-prefix value="New website enquiry" />
      {/* Honeypot field: hidden from real visitors, catches simple spam bots */}
      <p className="hidden">
        <label>
          Don&rsquo;t fill this out if you&rsquo;re human:
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Name" error={errors.name}>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            maxLength={60}
            className="field"
            placeholder="Your full name"
          />
        </FormField>
        <FormField id="mobile" label="Mobile number" error={errors.mobile}>
          <input
            {...fieldProps("mobile")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            className="field"
            placeholder="98401 97891"
          />
        </FormField>
      </div>

      <FormField id="email" label="Email" error={errors.email} className="mt-5">
        <input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          className="field"
          placeholder="you@email.com"
        />
      </FormField>

      <FormField id="service" label="Service required" error={errors.service} className="mt-5">
        <select {...fieldProps("service")} className="field cursor-pointer">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="message" label="Message" error={errors.message} className="mt-5">
        <textarea
          {...fieldProps("message")}
          rows={4}
          maxLength={2000}
          className="field"
          placeholder="Tell us a bit about what you're looking for..."
        />
      </FormField>

      {status === "error" && (
        <p role="alert" className="mt-4 font-body text-sm text-red-600">
          Something went wrong sending your message. Please try again, or
          email us directly at {site.emails[0]}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-navy focus-ring mt-6 w-full disabled:pointer-events-none disabled:opacity-60 sm:w-auto sm:!px-10"
      >
        {status === "sending" && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream"
          />
        )}
        {status === "sending" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}
