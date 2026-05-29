"use client";

import dynamic from "next/dynamic";

const Board = dynamic(
  () => import("./Board").then((mod) => mod.Board),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 items-center justify-center text-[var(--gray)]">
        Loading board...
      </div>
    ),
  },
);

export function BoardLoader() {
  return <Board />;
}
