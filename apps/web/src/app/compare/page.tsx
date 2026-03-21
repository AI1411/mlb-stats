import type { Metadata } from "next";
import { CompareClient } from "@/components/compare/CompareClient";

export const metadata: Metadata = {
  title: "選手比較",
  description: "2名のMLB選手のスタッツを並べて比較",
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      <h1 className="mb-6 font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:text-3xl">
        選手比較
      </h1>
      <CompareClient />
    </div>
  );
}
