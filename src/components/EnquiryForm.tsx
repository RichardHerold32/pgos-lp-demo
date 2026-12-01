"use client";

import { useRef, useState, type FormEvent } from "react";
import { useEnquiryConfig } from "@/components/EnquiryModal";
import { TurnstileError, useTurnstile } from "@/components/useTurnstile";
import { trackFormSubmitted } from "@/lib/gtm";
import { EMAIL_RE, LEAD_NETWORK_ERROR, MOBILE_RE, isAllowedEmailDomain, normalizeMobile } from "@/lib/lead";
import { findDuplicateLead, rememberSubmittedLead } from "@/lib/leadDuplicates";
import { submitLead } from "@/lib/submitLead";
import { rememberThankYou } from "@/lib/thankYou";

/*
 * The branch's enquiry form: one form for every curriculum the branch offers.
 *
 * The branch comes from the page (EnquiryProvider's config, built from the class master in
 * src/content/enquiry.ts). Every Pallavi branch is a day school, so there is no admission-type field.
 * The Grade list shows the CBSE classes to begin with. Only a branch with more than one curriculum
 * (Gandipet: CBSE and Cambridge International) shows the Curriculum field, which switches the Grade
 * list. The chosen grade decides the CRM class id, its curriculum id and the programme sent with the lead.
 */

type EnquiryFormProps = {
  /** "banner": the hero card. "popup": inside the enquiry modal. */
  variant: "banner" | "popup";
  titleId?: string;
};

type FieldName = "parentName" | "studentName" | "email" | "phone" | "curriculum" | "classId";

type Values = Record<FieldName, string>;

type Option = { value: string; label: string };

/** Validation and focus order; also the order the fields are shown in. */
const ORDER: FieldName[] = ["parentName", "studentName", "email", "phone", "curriculum", "classId"];

const LABELS: Record<FieldName, string> = {
  parentName: "Parent Name",
  studentName: "Student Name",
  email: "Email",
  phone: "Phone Number",
  curriculum: "Curriculum",
  classId: "Grade",
};

const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;

/** Returns an error message for one field, or "" when it is valid. Same rules and wording as the group's landing pages. */
function validateField(name: FieldName, values: Values): string {
  const v = values[name].trim();
  switch (name) {
    case "studentName":
    case "parentName": {
      if (!v) return `${LABELS[name]} is required.`;
      if (v.length < 2) return "Name must be at least 2 characters.";
      if (v.length > 60) return "Name must be 60 characters or fewer.";
      if (!NAME_RE.test(v)) return "Use letters, spaces, apostrophes or hyphens only.";
      return "";
    }
    case "phone": {
      if (!v) return `${LABELS.phone} is required.`;
      if (!MOBILE_RE.test(normalizeMobile(v))) return "Phone number must be exactly 10 digits and start with a digit between 6 and 9, excluding the country code.";
      return "";
    }
    case "email": {
      if (!v) return `${LABELS.email} is required.`;
      if (v.length > 120) return "Email must be 120 characters or fewer.";
      if (!EMAIL_RE.test(v)) return "Invalid email format.";
      if (!isAllowedEmailDomain(v)) return "Given email domain is not allowed.";
      return "";
    }
    case "curriculum":
    case "classId":
      return v ? "" : `${LABELS[name]} is required.`;
  }
}

const CHEVRON =
  "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%230c2e18' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e\")";

const control =
  "block w-full min-h-[42px] appearance-none rounded-lg border bg-white px-3 py-1.5 text-[15px] leading-[1.5] text-ink outline-none transition-[color,border-color,box-shadow] duration-150 placeholder:text-muted focus:ring-2 disabled:cursor-not-allowed disabled:bg-cream disabled:text-muted";

const controlOk = "border-field focus:border-green focus:ring-green/15";
const controlError = "border-red-600 focus:border-red-600 focus:ring-red-600/15";

const selectBox = "bg-[length:16px_12px] bg-[position:right_12px_center] bg-no-repeat pr-9";

// Half-width fields use tighter sizing.
const half = "!pl-2 !text-[12px]";

export default function EnquiryForm({ variant, titleId }: EnquiryFormProps) {
  const config = useEnquiryConfig();
  const isPopup = variant === "popup";
  const prefix = isPopup ? "popup_" : "";
  const formRef = useRef<HTMLFormElement>(null);

  // The CBSE grades are listed from the start: the curriculum is preselected, shown or not.
  const [values, setValues] = useState<Values>({ parentName: "", studentName: "", email: "", phone: "", curriculum: config.defaultCurriculum, classId: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Invisible Cloudflare Turnstile; off unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
  const { containerRef: turnstileRef, getToken: getTurnstileToken } = useTurnstile();

  const chooseCurriculum = config.curricula.length > 1;
  const classes: Option[] = config.classes.filter((c) => c.group === values.curriculum);
  // The Curriculum field takes part only where the branch offers a choice.
  const active = ORDER.filter((name) => name !== "curriculum" || chooseCurriculum);

  function setValue(name: FieldName, value: string) {
    const next = { ...values, [name]: value };
    const cleared: FieldName[] = [];
    if (name === "curriculum") {
      // Each curriculum has its own classes, so the grade is chosen again.
      next.classId = "";
      cleared.push("classId");
    }
    setValues(next);
    setSubmitError("");
    setErrors((prev) => {
      const updated = { ...prev };
      // A field already marked invalid is re-checked as the visitor corrects it.
      if (prev[name]) updated[name] = validateField(name, next) || undefined;
      for (const field of cleared) updated[field] = undefined;
      return updated;
    });
  }

  function onBlur(name: FieldName) {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) || undefined }));
  }

  function focusField(name: FieldName) {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const found: Partial<Record<FieldName, string>> = {};
    for (const name of active) {
      const message = validateField(name, values);
      if (message) found[name] = message;
    }
    setErrors(found);
    const firstInvalid = active.find((name) => found[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    const chosen = config.classes.find((c) => c.value === values.classId);
    if (!chosen) {
      setErrors({ classId: `${LABELS.classId} is required.` });
      focusField("classId");
      return;
    }

    // Duplicate guard: one enquiry per phone number / email per branch from this browser (checked before sending).
    const phone = normalizeMobile(values.phone);
    const email = values.email.trim();
    const duplicate = findDuplicateLead(config.school, phone, email);
    if (duplicate.phone || duplicate.email) {
      setErrors({ phone: duplicate.phone, email: duplicate.email });
      focusField(duplicate.phone ? "phone" : "email");
      return;
    }

    // Honeypot: a filled hidden field means a bot. Nothing is sent, and nothing tells it so.
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    if (honeypot) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      // Runs the challenge now and returns a single-use token ("" when Turnstile is off).
      const turnstileToken = await getTurnstileToken();
      const source = isPopup ? "cta" : "hero";
      const result = await submitLead({
        school: config.school,
        program: chosen.program,
        source,
        studentName: values.studentName.trim(),
        parentName: values.parentName.trim(),
        email,
        phone,
        curriculumId: chosen.curriculumId,
        classId: chosen.value,
        turnstileToken,
      });
      if (!result.ok) {
        // The form stays filled in so the visitor can try again.
        setSubmitting(false);
        setSubmitError(result.message);
        return;
      }
      // Block repeat enquiries from this browser only once the lead is accepted (not in demo mode, so the
      // same test details can be used again).
      if (!result.demo) rememberSubmittedLead(config.school, phone, email);
      if (result.duplicate) {
        // The CRM already has this number: no new lead, so no thank-you page and no conversion event.
        setSubmitting(false);
        setSubmitError("We already have an enquiry with this phone number. Our admissions team will call you back.");
        return;
      }
      // The thank-you page opens with a full page load, so Tag Manager sees its URL; it pushes the conversion
      // event from the note left here. When storage is blocked the event is pushed now instead.
      const pending = { school: config.school, program: chosen.program, source, grade: chosen.label } as const;
      if (!rememberThankYou(pending)) trackFormSubmitted(pending);
      // The button keeps showing "Submitting..." until the page changes.
      window.location.assign(config.thankYouPath);
    } catch (err) {
      setSubmitting(false);
      if (err instanceof TurnstileError) {
        console.warn("[enquiry] turnstile:", err.message);
        setSubmitError("We could not verify your browser. Please try again, or call us instead.");
        return;
      }
      console.error("Submission error:", err);
      setSubmitError(LEAD_NETWORK_ERROR);
    }
  }

  // One message at a time under the button: a send failure, else the first invalid field.
  const firstError = active.map((name) => errors[name]).find(Boolean);
  const message = submitError || firstError || "";

  const fieldProps = (name: FieldName) => ({
    name,
    id: `${prefix}${name}`,
    required: true,
    "aria-label": LABELS[name],
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${prefix}form-status` : undefined,
    onBlur: () => onBlur(name),
  });
  const tone = (name: FieldName) => (errors[name] ? controlError : controlOk);

  const select = (name: FieldName, placeholder: string, options: Option[], extra: { disabled?: boolean; className?: string } = {}) => (
    <select
      {...fieldProps(name)}
      title={LABELS[name]}
      className={`${control} ${selectBox} ${tone(name)} ${extra.className ?? ""}`}
      style={{ backgroundImage: CHEVRON }}
      disabled={extra.disabled}
      value={values[name]}
      onChange={(e) => setValue(name, e.target.value)}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );

  // The popup pairs the short text fields; the narrower hero card gives each its own row.
  const pair = isPopup ? "col-span-1" : "col-span-2";
  const pairText = isPopup ? `${half} !pr-2` : "";

  return (
    <div
      className={
        isPopup
          ? "w-full bg-white"
          : "w-full rounded-[24px] bg-white p-[22px] shadow-[0_20px_45px_rgb(12_46_24/0.25)] lg:p-2.5"
      }
    >
      <h5
        id={titleId}
        className="mb-1 text-center font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-navy lg:text-[24px]"
      >
        Enquire Now
      </h5>
      <p className="mb-3 text-center text-[15px] leading-[1.6] text-muted lg:mb-2 lg:text-[13px] lg:leading-[1.4]">
        Share your details and our admissions team will call you back.
      </p>
      <form ref={formRef} onSubmit={handleSubmit} noValidate name={isPopup ? "contactform-popup" : "contactform"}>
        <div className={`grid grid-cols-2 gap-2 ${isPopup ? "" : "px-1 pt-2"}`}>
          <div className={pair}>
            <input
              {...fieldProps("parentName")}
              type="text"
              placeholder="Parent Name*"
              autoComplete="name"
              maxLength={60}
              className={`${control} ${tone("parentName")} ${pairText}`}
              value={values.parentName}
              onChange={(e) => setValue("parentName", e.target.value)}
            />
          </div>
          <div className={pair}>
            <input
              {...fieldProps("studentName")}
              type="text"
              placeholder="Student Name*"
              autoComplete="off"
              maxLength={60}
              className={`${control} ${tone("studentName")} ${pairText}`}
              value={values.studentName}
              onChange={(e) => setValue("studentName", e.target.value)}
            />
          </div>
          <div className={pair}>
            <input
              {...fieldProps("email")}
              type="email"
              placeholder="Email*"
              autoComplete="email"
              maxLength={120}
              className={`${control} ${tone("email")} ${pairText}`}
              value={values.email}
              onChange={(e) => setValue("email", e.target.value)}
            />
          </div>
          <div className={pair}>
            <div className="group flex w-full items-stretch">
              <span
                className={`flex items-center whitespace-nowrap rounded-l-lg border border-r-0 bg-cream font-semibold text-navy ${
                  errors.phone ? "border-red-600" : "border-field group-focus-within:border-green"
                } ${isPopup ? "px-2 text-[12px]" : "px-2.5 text-[15px]"}`}
              >
                +91
              </span>
              <input
                {...fieldProps("phone")}
                type="tel"
                placeholder="Phone Number*"
                autoComplete="tel-national"
                inputMode="numeric"
                maxLength={10}
                className={`${control} ${tone("phone")} !rounded-l-none ${pairText}`}
                value={values.phone}
                // Digits only; anything else typed or pasted is dropped.
                onChange={(e) => setValue("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </div>
          </div>
          {/* Only where the branch offers more than one curriculum; elsewhere the grades below are its CBSE classes. */}
          {chooseCurriculum && <div className="col-span-2">{select("curriculum", "Select Curriculum*", config.curricula)}</div>}
          <div className="col-span-2">{select("classId", "Select Grade*", classes, { disabled: classes.length === 0 })}</div>
          {/* Honeypot: hidden from people, filled by bots. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
          <div ref={turnstileRef} className="col-span-2 empty:hidden" />
          <div className="col-span-2 mt-2">
            <button
              type="submit"
              disabled={submitting}
              className={`w-full rounded-full bg-sun p-3 text-[16px] font-semibold text-navy transition-colors duration-200 hover:bg-sun-dark ${
                submitting ? "pointer-events-none opacity-70" : ""
              }`}
            >
              {submitting ? "Submitting..." : "Request a Callback"}
            </button>
          </div>
          <div
            id={`${prefix}form-status`}
            className="col-span-2 text-center text-[13px] font-semibold leading-[1.35]"
            role="status"
          >
            {message && <span className="text-red-700">{message}</span>}
          </div>
        </div>
      </form>
    </div>
  );
}
