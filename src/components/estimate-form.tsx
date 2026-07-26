"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { requestEstimate } from "@/app/contact/actions";
import { initialEstimateState, PROJECT_TYPES } from "@/app/contact/form-config";

const fieldBase =
  "w-full border border-rule bg-surface px-4 py-3 text-ink transition-colors placeholder:text-ink-faint focus:border-brass focus:outline-none";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-brass">
      {message}
    </p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="u-label bg-ink px-7 py-4 text-ground transition-colors hover:bg-brass disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Sending…" : "Request my estimate"}
    </button>
  );
}

export function EstimateForm() {
  const [state, formAction] = useActionState(
    requestEstimate,
    initialEstimateState,
  );

  if (state.status === "success") {
    return (
      <div className="border border-brass p-8" role="status">
        <p className="u-label text-brass">Request received</p>
        <p className="mt-5 font-display text-2xl font-semibold">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      {state.status === "error" && Object.keys(state.fieldErrors).length === 0 && (
        <p
          role="alert"
          className="border border-brass bg-surface px-5 py-4 text-ink"
        >
          {state.message}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="u-label block text-ink-soft">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-describedby={state.fieldErrors.name ? "name-error" : undefined}
            aria-invalid={Boolean(state.fieldErrors.name)}
            className={`${fieldBase} mt-3`}
          />
          <FieldError id="name-error" message={state.fieldErrors.name} />
        </div>

        <div>
          <label htmlFor="projectType" className="u-label block text-ink-soft">
            Project type
          </label>
          <select
            id="projectType"
            name="projectType"
            defaultValue=""
            className={`${fieldBase} mt-3`}
          >
            <option value="">Not sure yet</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <FieldError
            id="projectType-error"
            message={state.fieldErrors.projectType}
          />
        </div>

        <div>
          <label htmlFor="email" className="u-label block text-ink-soft">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-describedby={
              state.fieldErrors.email ? "email-error" : undefined
            }
            aria-invalid={Boolean(state.fieldErrors.email)}
            className={`${fieldBase} mt-3`}
          />
          <FieldError id="email-error" message={state.fieldErrors.email} />
        </div>

        <div>
          <label htmlFor="phone" className="u-label block text-ink-soft">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-describedby={
              state.fieldErrors.phone ? "phone-error" : undefined
            }
            aria-invalid={Boolean(state.fieldErrors.phone)}
            className={`${fieldBase} mt-3`}
          />
          <FieldError id="phone-error" message={state.fieldErrors.phone} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="u-label block text-ink-soft">
          What are you thinking about?
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="A rough description is plenty — the room, roughly when you would like it done, anything you already know you want."
          aria-describedby={
            state.fieldErrors.message ? "message-error" : undefined
          }
          aria-invalid={Boolean(state.fieldErrors.message)}
          className={`${fieldBase} mt-3 resize-y`}
        />
        <FieldError id="message-error" message={state.fieldErrors.message} />
      </div>

      {/* Honeypot — visually and programmatically hidden from people. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton />
        <p className="text-sm text-ink-faint">
          We use your details to answer this enquiry, nothing else.
        </p>
      </div>
    </form>
  );
}
