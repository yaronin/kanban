import type { Board } from "./types";

export const initialBoard: Board = {
  title: "Product Launch",
  columns: [
    {
      id: "col-1",
      title: "Backlog",
      cardIds: ["card-1", "card-2"],
    },
    {
      id: "col-2",
      title: "Ready",
      cardIds: ["card-3"],
    },
    {
      id: "col-3",
      title: "In Progress",
      cardIds: ["card-4", "card-5"],
    },
    {
      id: "col-4",
      title: "Review",
      cardIds: ["card-6"],
    },
    {
      id: "col-5",
      title: "Done",
      cardIds: ["card-7", "card-8"],
    },
  ],
  cards: {
    "card-1": {
      id: "card-1",
      title: "Research competitors",
      details: "Compile a short report on top three competitors.",
    },
    "card-2": {
      id: "card-2",
      title: "Define MVP scope",
      details: "List must-have features for the first release.",
    },
    "card-3": {
      id: "card-3",
      title: "Design wireframes",
      details: "Low-fidelity wireframes for main user flows.",
    },
    "card-4": {
      id: "card-4",
      title: "Build landing page",
      details: "Hero, features section, and signup CTA.",
    },
    "card-5": {
      id: "card-5",
      title: "Set up analytics",
      details: "Integrate basic event tracking for key actions.",
    },
    "card-6": {
      id: "card-6",
      title: "QA smoke tests",
      details: "Run through critical paths before launch.",
    },
    "card-7": {
      id: "card-7",
      title: "Write release notes",
      details: "Summarize changes for the launch announcement.",
    },
    "card-8": {
      id: "card-8",
      title: "Team kickoff",
      details: "Align on goals and timeline for the sprint.",
    },
  },
};
