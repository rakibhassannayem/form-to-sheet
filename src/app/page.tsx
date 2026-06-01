"use client";

import { useState } from "react";
import { submitToGoogleSheet } from "./actions";

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus(null);

    const formData = new FormData(event.currentTarget);
    const result = await submitToGoogleSheet(formData);

    setPending(false);
    setStatus(result.message);

    if (result.success) {
      event.currentTarget.reset(); // Clear form on success
    }
  }

  return (
    <main className="bg-gray-500 min-h-screen">
      <div className="bg-white/50 max-w-100 border mx-auto my-10 p-5">
        <h2 className="text-2xl mb-3 font-semibold">Submit to Google Sheets</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="block mb-1.5">
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full p-2 border"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1.5">
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full p-2 border"
            />
          </div>

          <div>
            <label htmlFor="message" className="block 1.5">
              Message:
            </label>
            <textarea
              id="message"
              name="message"
              required
              className="w-full p-2 border"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="p-2 cursor-pointer bg-black text-white font-bold"
          >
            {pending ? "Submitting..." : "Submit"}
          </button>
        </form>

        {status && <p className="mt-4 font-bold">{status}</p>}
      </div>
    </main>
  );
}
