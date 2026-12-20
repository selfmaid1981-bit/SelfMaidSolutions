import { useState, type FormEvent } from "react";
import { CleaningFooter, CleaningHeader } from "@/components/cleaning-public";
import { SEOHead } from "@/components/ui/seo-head";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "city", label: "City or service area", type: "text", autoComplete: "address-level2" },
];

const controlStyle = "mt-1 block w-full rounded-md border border-[#bca586] bg-white px-3 py-2 text-[#291e14]";

export default function CleanerApplication() {
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || receipt) return;

    const details = Object.fromEntries(new FormData(event.currentTarget));
    setError("");
    setSubmitting(true);
    try {
      const fingerprint = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(details)));
      const retryKey = "selfmaid:application:" + Array.from(new Uint8Array(fingerprint)).join("-");
      const requestId = sessionStorage.getItem(retryKey) || crypto.randomUUID();
      sessionStorage.setItem(retryKey, requestId);
      const response = await fetch("/api/cleaner-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, contactAllowed: true, requestId }),
      });
      if (response.status !== 201) throw new Error("Application not confirmed");
      const result = await response.json();
      if (typeof result.leadId !== "string" || !result.leadId) throw new Error("Receipt missing");
      setReceipt(result.leadId);
    } catch {
      setError("We couldn’t confirm your application. You can retry or contact Self-Maid for help.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="cleaning-public">
      <SEOHead
        title="Apply to Clean | Self-Maid Cleaning Solutions"
        description="Tell Self-Maid where you work and share your cleaning experience."
        canonical="https://selfmaidllc.com/apply-to-clean"
      />
      <CleaningHeader />
      <main>
        <section className="cleaning-intro" aria-labelledby="application-title">
          <div className="cleaning-public-wrap">
            <h1 id="application-title">Apply to clean with Self-Maid</h1>
            <p>Tell us where you work and share your cleaning experience.</p>
          </div>
        </section>
        <div className="cleaning-public-wrap py-10">
          <div className="max-w-xl rounded-xl border border-[#ddcdb9] bg-[#fffcf6] p-5 sm:p-8">
            {receipt ? (
              <div role="status">
                <h2 className="text-2xl font-bold">Application received</h2>
                <p className="mt-2">Your reference number is {receipt}.</p>
              </div>
            ) : (
              <form className="grid gap-4" aria-labelledby="application-title" onSubmit={submit}>
                {fields.map(({ name, label, type, autoComplete }) => (
                  <label className="font-semibold" key={name}>
                    {label}
                    <input className={controlStyle} name={name} type={type} autoComplete={autoComplete} required maxLength={250} />
                  </label>
                ))}
                <label className="font-semibold">
                  Cleaning experience
                  <textarea className={controlStyle} name="experience" rows={4} maxLength={2000} required />
                </label>
                <label className="flex items-start gap-2">
                  <input className="mt-1" type="checkbox" name="consent" required />
                  Self-Maid may contact me about this application.
                </label>
                <button className="cleaning-primary justify-self-start disabled:opacity-60" type="submit" disabled={submitting}>
                  {submitting ? "Submitting…" : "Submit application"}
                </button>
                {error && <p role="alert">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </main>
      <CleaningFooter />
    </div>
  );
}
