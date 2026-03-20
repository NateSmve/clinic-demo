"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      reason: (form.elements.namedItem("reason") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <div className="text-5xl mb-4">&#10003;</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Thank you!</h1>
        <p className="text-gray-600">
          We&apos;ve received your request and will contact you to confirm your
          appointment.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
        Request an Appointment
      </h1>
      <p className="text-gray-600 text-center mb-10">
        Fill out the form below and our team will contact you to schedule your
        visit.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Full Name" name="name" type="text" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone Number" name="phone" type="tel" required />
        <div>
          <label htmlFor="reason" className="block text-sm text-gray-600 mb-1.5 font-medium">
            Reason for Visit
          </label>
          <select
            id="reason"
            name="reason"
            className="w-full rounded-lg bg-white border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-teal-500 focus:ring-0"
          >
            <option value="new-patient">New Patient Visit</option>
            <option value="annual-physical">Annual Physical</option>
            <option value="sick-visit">Sick Visit</option>
            <option value="follow-up">Follow-Up</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm text-gray-600 mb-1.5 font-medium">
            Additional Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Please share any symptoms, preferred dates/times, or other information..."
            className="w-full rounded-lg bg-white border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-teal-500 focus:ring-0 resize-y"
          />
        </div>

        {status === "error" && (
          <p className="text-red-600 text-sm" role="alert">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-3 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-500 transition-colors disabled:opacity-50"
        >
          {status === "submitting" ? "Sending..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm text-gray-600 mb-1.5 font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg bg-white border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-teal-500 focus:ring-0"
      />
    </div>
  );
}
