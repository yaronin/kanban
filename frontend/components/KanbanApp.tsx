"use client";

import dynamic from "next/dynamic";
import { BoardStatic } from "./board/BoardStatic";

const BoardInteractive = dynamic(
  () =>
    import("./board/BoardInteractive").then((mod) => mod.BoardInteractive),
  {
    ssr: false,
    loading: () => <BoardStatic />,
  },
);

export function KanbanApp() {
  return <BoardInteractive />;
}
