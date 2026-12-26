import { Avatar, KanbanBoard, KanbanCard, type KanbanColumn } from "diakokit";
import { useState } from "react";

interface Task {
  id: string;
  title: string;
  tag: { label: string; tone: "brand" | "warning" | "neutral" };
  due: string;
  owner: string;
}

const initial: KanbanColumn<Task>[] = [
  {
    id: "todo",
    title: "To do",
    cards: [
      {
        id: "t1",
        title: "Laptops for the new design hires",
        tag: { label: "Hardware", tone: "brand" },
        due: "Dec 20",
        owner: "Sara Ahmadi",
      },
      {
        id: "t2",
        title: "Renew the Figma licence",
        tag: { label: "Software", tone: "neutral" },
        due: "Dec 22",
        owner: "Daniel Kim",
      },
      {
        id: "t3",
        title: "Office chair for Leila",
        tag: { label: "Furniture", tone: "neutral" },
        due: "Jan 3",
        owner: "Leila Rahimi",
      },
    ],
  },
  {
    id: "review",
    title: "In review",
    cards: [
      {
        id: "t4",
        title: "Second monitor for support",
        tag: { label: "Urgent", tone: "warning" },
        due: "Today",
        owner: "Omid Karimi",
      },
    ],
  },
  {
    id: "approved",
    title: "Approved",
    cards: [
      {
        id: "t5",
        title: "Conference tickets (2)",
        tag: { label: "Travel", tone: "neutral" },
        due: "Feb 10",
        owner: "Iris Chen",
      },
    ],
  },
  { id: "done", title: "Done", cards: [] },
];

export default function Requests() {
  const [columns, setColumns] = useState(initial);
  const move = (cardId: string, to: string, index: number) =>
    setColumns((all) => {
      const card = all.flatMap((c) => c.cards).find((c) => c.id === cardId);
      if (!card) return all;
      return all.map((column) => {
        const cards = column.cards.filter((c) => c.id !== cardId);
        if (column.id === to) cards.splice(index, 0, card);
        return { ...column, cards };
      });
    });

  const add = (to: string) =>
    setColumns((all) =>
      all.map((column) =>
        column.id === to
          ? {
              ...column,
              cards: [
                ...column.cards,
                {
                  id: `new-${Date.now()}`,
                  title: "New request",
                  tag: { label: "Draft", tone: "neutral" },
                  due: "No date",
                  owner: "You",
                },
              ],
            }
          : column,
      ),
    );

  return (
    <KanbanBoard
      aria-label="Purchase requests"
      className="w-full"
      columns={columns}
      getCardLabel={(task) => task.title}
      onMove={move}
      onAdd={add}
      renderCard={(task) => (
        <KanbanCard
          tag={task.tag}
          title={task.title}
          meta={`Due ${task.due}`}
          assignee={<Avatar name={task.owner} size="xs" />}
        />
      )}
    />
  );
}
