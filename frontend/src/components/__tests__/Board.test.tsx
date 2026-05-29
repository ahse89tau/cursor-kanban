import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Board } from "../Board";

function getBoard() {
  return within(screen.getByTestId("board-columns"));
}

describe("Board", () => {
  it("renders five columns with seed cards", () => {
    render(<Board />);
    expect(screen.getByText("Backlog")).toBeInTheDocument();
    expect(screen.getByText("Discovery")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Review")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    expect(screen.getByText("Research competitors")).toBeInTheDocument();
  });

  it("adds a card to a column", async () => {
    const user = userEvent.setup();
    render(<Board />);
    const board = getBoard();

    await user.click(board.getByTestId("column-add-col-done"));
    await user.type(screen.getByTestId("add-card-title"), "Ship MVP");
    await user.type(screen.getByTestId("add-card-details"), "Release to users");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("Ship MVP")).toBeInTheDocument();
  });

  it("deletes a card", async () => {
    const user = userEvent.setup();
    render(<Board />);
    const board = getBoard();

    await user.click(board.getByTestId("card-delete-card-1"));
    expect(screen.queryByText("Research competitors")).not.toBeInTheDocument();
  });

  it("renames a column", async () => {
    const user = userEvent.setup();
    render(<Board />);
    const board = getBoard();

    await user.click(board.getByTestId("column-title-col-backlog"));
    const input = board.getByTestId("column-rename-input-col-backlog");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.keyboard("{Enter}");

    expect(screen.getByText("Ideas")).toBeInTheDocument();
    expect(screen.queryByText("Backlog")).not.toBeInTheDocument();
  });
});
