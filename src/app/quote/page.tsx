import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteFlow } from "@/components/quote/QuoteFlow";

export const metadata: Metadata = { title: "Get a quote" };

export default function QuotePage() {
  return (
    <section className="flex min-h-[calc(100dvh-var(--header-h))] flex-col">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-12">
        <Suspense fallback={<div className="flex-1" />}>
          <QuoteFlow initialService={null} />
        </Suspense>
      </div>
    </section>
  );
}
