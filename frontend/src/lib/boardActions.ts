import type { BoardState, Card } from "./types";

export function renameColumn(
  state: BoardState,
  columnId: string,
  title: string,
): BoardState {
  const trimmed = title.trim();
  if (!trimmed) return state;

  return {
    columns: state.columns.map((col) =>
      col.id === columnId ? { ...col, title: trimmed } : col,
    ),
  };
}

export function addCard(
  state: BoardState,
  columnId: string,
  title: string,
  details: string,
  id?: string,
): BoardState {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) return state;

  const newCard: Card = {
    id: id ?? crypto.randomUUID(),
    title: trimmedTitle,
    details: details.trim(),
  };

  return {
    columns: state.columns.map((col) =>
      col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col,
    ),
  };
}

export function deleteCard(
  state: BoardState,
  columnId: string,
  cardId: string,
): BoardState {
  return {
    columns: state.columns.map((col) =>
      col.id === columnId
        ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
        : col,
    ),
  };
}

export function moveCard(
  state: BoardState,
  cardId: string,
  toColumnId: string,
  toIndex: number,
): BoardState {
  let movedCard: Card | undefined;

  const columnsWithoutCard = state.columns.map((col) => {
    const index = col.cards.findIndex((c) => c.id === cardId);
    if (index === -1) return col;
    movedCard = col.cards[index];
    return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
  });

  if (!movedCard) return state;

  return {
    columns: columnsWithoutCard.map((col) => {
      if (col.id !== toColumnId) return col;
      const cards = [...col.cards];
      const index = Math.min(Math.max(0, toIndex), cards.length);
      cards.splice(index, 0, movedCard!);
      return { ...col, cards };
    }),
  };
}

export function findColumnIdForCard(
  state: BoardState,
  cardId: string,
): string | undefined {
  return state.columns.find((col) => col.cards.some((c) => c.id === cardId))
    ?.id;
}
