import type { Metadata } from "next";
import { PlayerSearch } from "@/components/players/PlayerSearch";

export const metadata: Metadata = {
  title: "選手検索",
  description: "MLB選手を日本語名・英語名でインクリメンタルサーチ",
};

export default function PlayersPage() {
  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      <h1 className="mb-6 font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:text-3xl">
        選手検索
      </h1>
      <PlayerSearch />
    </div>
  );
}
