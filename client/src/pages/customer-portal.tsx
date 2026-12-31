import { SEOHead } from "@/components/ui/seo-head";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Link } from "wouter";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";

export default function CustomerPortal() {
  return (
    <>
      <SEOHead title="Customer Care | Self-Maid Cleaning Solutions" description="Contact Self-Maid for personalized assistance with your cleaning request." />
      <Navigation />
      <main className="min-h-[70vh] bg-[#f8f6f0] px-5 pb-20 pt-28 sm:pt-36">
        <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#d9c49b] bg-white shadow-sm">
          <header className="bg-[#101b2d] px-7 py-12 text-white sm:px-12 sm:py-16">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-[#e7cc91]">Personal service</p>
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Your home. Your care.</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">We’re here to help with your existing cleaning request or your next visit.</p>
          </header>
          <div className="space-y-7 px-7 py-9 sm:px-12">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#9a7133]" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-semibold text-[#101b2d]">Your privacy comes first.</h2>
                <p className="mt-2 leading-relaxed text-slate-600">Online booking history is temporarily unavailable while we improve secure account access. For updates to an existing request, please contact our team directly.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="tel:+13346694824" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#101b2d] px-5 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"><Phone className="h-4 w-4" aria-hidden="true" /> (334) 669-4824</a>
              <Link href="/booking" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#9a7133] px-5 py-3 font-semibold text-[#101b2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Request a cleaning <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
