import type { BoardState } from "./types";

export const initialBoard: BoardState = {
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      cards: [
        {
          id: "card-1",
          title: "Research competitors",
          details: "Review top 5 Kanban tools and note UX patterns.",
        },
        {
          id: "card-2",
          title: "Draft user stories",
          details: "Capture MVP scope for the single-board experience.",
        },
      ],
    },
    {
      id: "col-discovery",
      title: "Discovery",
      cards: [
        {
          id: "card-3",
          title: "Define color palette",
          details: "Apply navy, blue, purple, yellow, and gray consistently.",
        },
      ],
    },
    {
      id: "col-progress",
      title: "In Progress",
      cards: [
        {
          id: "card-4",
          title: "Build board layout",
          details: "Five fixed columns with horizontal scroll on small screens.",
        },
        {
          id: "card-5",
          title: "Implement drag and drop",
          details: "Move cards between columns and reorder within a column.",
        },
      ],
    },
    {
      id: "col-review",
      title: "Review",
      cards: [
        {
          id: "card-6",
          title: "Accessibility pass",
          details: "Keyboard drag, focus states, and readable contrast.",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      cards: [
        {
          id: "card-7",
          title: "Project scaffolding",
          details: "Next.js app, tooling, and test setup complete.",
        },
        {
          id: "card-8",
          title: "Seed dummy data",
          details: "Board opens with sample cards across all columns.",
        },
      ],
    },
  ],
};
