import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReturnedBooksPage from "../../pages/Book/ReturnedBooksPage";

type MockReturnedBook = {
  returnedBookId: number;
  person: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt: string;
  book: {
    id: number;
    title: string;
    author: string;
  } | null;
};

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),

  returnedBooks: [
    {
      returnedBookId: 1,
      person: "John Smith",
      borrowedAt: "2024-01-01",
      dueDate: "2024-01-15",
      returnedAt: "2024-01-12",
      book: {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald"
      }
    },
    {
      returnedBookId: 2,
      person: "Jane Doe",
      borrowedAt: "2024-02-01",
      dueDate: "2024-02-15",
      returnedAt: "2024-02-14",
      book: {
        id: 2,
        title: "Animal Farm",
        author: "George Orwell"
      }
    }
  ] as MockReturnedBook[],

  loadingState: {
    isLoading: false,
    error: null as string | null
  }
}));

// Mock Redux
vi.mock("react-redux", () => ({
  useDispatch: () => mocks.dispatch,

  useSelector: (selector: (state: unknown) => unknown) =>
    selector({
      loanSlice: {
        returnedBooks: mocks.returnedBooks
      },
      loadingErrorSlice: mocks.loadingState
    })
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    container: "container",
    header: "header",
    title: "title",
    subtitle: "subtitle",
    stats: "stats",
    statsTitle: "statsTitle",
    statsNumber: "statsNumber",
    statsIcon: "statsIcon",
    list: "list",
    card: "card",
    bookHeader: "bookHeader",
    bookIcon: "bookIcon",
    bookInfo: "bookInfo",
    bookTitle: "bookTitle",
    author: "author",
    returnedBadge: "returnedBadge",
    person: "person",
    personLabel: "personLabel",
    personName: "personName",
    dates: "dates",
    dateBox: "dateBox",
    dateLabel: "dateLabel",
    dateValue: "dateValue",
    message: "message",
    messageIcon: "messageIcon",
    messageTitle: "messageTitle",
    retryButton: "retryButton"
  })
}));

describe("ReturnedBooksPage component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.returnedBooks = [
      {
        returnedBookId: 1,
        person: "John Smith",
        borrowedAt: "2024-01-01",
        dueDate: "2024-01-15",
        returnedAt: "2024-01-12",
        book: {
          id: 1,
          title: "The Great Gatsby",
          author: "F. Scott Fitzgerald"
        }
      },
      {
        returnedBookId: 2,
        person: "Jane Doe",
        borrowedAt: "2024-02-01",
        dueDate: "2024-02-15",
        returnedAt: "2024-02-14",
        book: {
          id: 2,
          title: "Animal Farm",
          author: "George Orwell"
        }
      }
    ];

    mocks.loadingState.isLoading = false;
    mocks.loadingState.error = null;
  });

  it("renders the returned books heading and subtitle", () => {
    render(<ReturnedBooksPage />);

    expect(
      screen.getByRole("heading", { name: "Returned Books" })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Explore the history of borrowed and returned books in your library."
      )
    ).toBeInTheDocument();
  });

  it("fetches all returned books when the page loads", () => {
    render(<ReturnedBooksPage />);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_ALL_RETURNED_BOOKS"
    });
  });

  it("displays returned book information", () => {
    render(<ReturnedBooksPage />);

    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
    expect(screen.getByText("Animal Farm")).toBeInTheDocument();

    expect(screen.getByText("F. Scott Fitzgerald")).toBeInTheDocument();
    expect(screen.getByText("George Orwell")).toBeInTheDocument();

    expect(screen.getByText("John Smith")).toBeInTheDocument();
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
  });

  it("displays the returned badge for each book", () => {
    render(<ReturnedBooksPage />);

    expect(screen.getAllByText("✓ Returned")).toHaveLength(2);
  });

  it("displays the total number of returned books", () => {
    render(<ReturnedBooksPage />);

    expect(screen.getByText("Total returned books")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("displays the borrowed, due and returned date labels", () => {
    render(<ReturnedBooksPage />);

    expect(screen.getAllByText("Borrowed date")).toHaveLength(2);
    expect(screen.getAllByText("Due date")).toHaveLength(2);
    expect(screen.getAllByText("Returned date")).toHaveLength(2);
  });

  it("displays fallback information when book details are unavailable", () => {
    mocks.returnedBooks = [
      {
        returnedBookId: 3,
        person: "Alex Brown",
        borrowedAt: "2024-03-01",
        dueDate: "2024-03-15",
        returnedAt: "2024-03-10",
        book: null
      }
    ];

    render(<ReturnedBooksPage />);

    expect(screen.getByText("Book unavailable")).toBeInTheDocument();
    expect(screen.getByText("Unknown author")).toBeInTheDocument();
  });

  it("displays Unknown date when a date is invalid", () => {
    mocks.returnedBooks = [
      {
        returnedBookId: 4,
        person: "Alex Brown",
        borrowedAt: "invalid-date",
        dueDate: "2024-03-15",
        returnedAt: "2024-03-10",
        book: {
          id: 4,
          title: "Test Book",
          author: "Test Author"
        }
      }
    ];

    render(<ReturnedBooksPage />);

    expect(screen.getByText("Unknown date")).toBeInTheDocument();
  });

  it("displays the loading message", () => {
    mocks.loadingState.isLoading = true;

    render(<ReturnedBooksPage />);

    expect(screen.getByText("Loading returned books...")).toBeInTheDocument();

    expect(
      screen.getByText("Please wait while we get your records.")
    ).toBeInTheDocument();
  });

  it("displays an error message", () => {
    mocks.loadingState.error = "Failed to fetch returned books";

    render(<ReturnedBooksPage />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();

    expect(
      screen.getByText("Failed to fetch returned books")
    ).toBeInTheDocument();
  });

  it("fetches returned books again when Try Again is clicked", async () => {
    const user = userEvent.setup();

    mocks.loadingState.error = "Failed to fetch returned books";

    render(<ReturnedBooksPage />);

    await user.click(screen.getByRole("button", { name: "Try Again" }));

    expect(mocks.dispatch).toHaveBeenCalledTimes(2);

    expect(mocks.dispatch).toHaveBeenLastCalledWith({
      type: "FETCH_ALL_RETURNED_BOOKS"
    });
  });

  it("displays an empty state when there are no returned books", () => {
    mocks.returnedBooks = [];

    render(<ReturnedBooksPage />);

    expect(screen.getByText("No returned books yet")).toBeInTheDocument();

    expect(
      screen.getByText(
        "Returned books will appear here when someone returns a borrowed book."
      )
    ).toBeInTheDocument();

    expect(screen.getByText("Total returned books")).toBeInTheDocument();
  });
});
