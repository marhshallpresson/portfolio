import { ArrowUpRight } from "lucide-react";

export function PaymentPlaybook() {
  return (
    <section id="payment-playbook" aria-labelledby="payment-playbook-heading" className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[1fr_1.06fr]">
        <div className="flex flex-col items-start justify-center p-6 sm:p-10">
          <p className="eyebrow">Developer resource</p>
          <h2 id="payment-playbook-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Payment Automation Playbook</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">A customer paid, but the app still says pending. Learn what to verify before issuing a ticket or releasing an order, and how to handle the same confirmation twice.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">Downloadable guide, offline Python lab, and reconciliation tracker. No live payment keys needed for the lab.</p>
          <a href="https://selar.com/l9b9k4z531" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink hover:opacity-90">
            Get the playbook <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/resources/payment-automation-playbook.svg" alt="Ticket checkout example: verify payment on the server, issue one ticket, and ignore repeat confirmations." width={800} height={500} loading="lazy" decoding="async" className="block h-full min-h-0 w-full bg-[#102033] object-contain" />
      </div>
    </section>
  );
}
