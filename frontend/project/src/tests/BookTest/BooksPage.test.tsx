import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BooksPage from "../../pages/Book/BooksPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  navigate: vi.fn(),
  searchParams: new URLSearchParams("page=1"),
  setSearchParams: vi.fn(),
  books: [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description: "A classic novel.",
      imgs: ["https://example.com/gatsby.jpg"],
      createdAt: "2024-01-01"
    },
    {
      id: 2,
      title: "Animal Farm",
      author: "George Orwell",
      description: "A political novel.",
      imgs: ["https://example.com/animal.jpg"],
      createdAt: "2024-02-01"
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      description: "A dystopian novel.",
      imgs: ["https://example.com/1984.jpg"],
      createdAt: "2024-03-01"
    }
  ] as {
    id: number;
    title: string;
    author: string;
    description: string;
    imgs: string[];
    createdAt: string;
  }[],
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
      bookSlice: {
        books: mocks.books
      },
      loadingErrorSlice: mocks.loadingState
    })
}));

// Mock React Router
vi.mock("react-router-dom", () => ({
  useNavigate: () => mocks.navigate,
  useSearchParams: () => [mocks.searchParams, mocks.setSearchParams]
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    header: "header",
    title: "title",
    subtitle: "subtitle",
    controls: "controls",
    controlGroup: "controlGroup",
    label: "label",
    input: "input",
    sectionTitle: "sectionTitle",
    count: "count",
    message: "message",
    error: "error",
    grid: "grid",
    card: "card",
    bookImage: "bookImage",
    bookTitle: "bookTitle",
    author: "author",
    description: "description",
    button: "button",
    pagination: "pagination",
    pageButton: "pageButton",
    pageNumbers: "pageNumbers",
    activePage: "activePage",
    pageInfo: "pageInfo"
  })
}));

describe("BooksPage component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.books = [
      {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A classic novel.",
        imgs: ["https://example.com/gatsby.jpg"],
        createdAt: "2024-01-01"
      },
      {
        id: 2,
        title: "Animal Farm",
        author: "George Orwell",
        description: "A political novel.",
        imgs: ["https://example.com/animal.jpg"],
        createdAt: "2024-02-01"
      },
      {
        id: 3,
        title: "1984",
        author: "George Orwell",
        description: "A dystopian novel.",
        imgs: ["https://example.com/1984.jpg"],
        createdAt: "2024-03-01"
      }
    ];

    mocks.searchParams = new URLSearchParams("page=1");

    mocks.loadingState.isLoading = false;
    mocks.loadingState.error = null;
  });

  it("renders the books heading and book cards", () => {
    render(<BooksPage />);

    expect(
      screen.getByRole("heading", { name: "Our Books" })
    ).toBeInTheDocument();

    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
    expect(screen.getByText("Animal Farm")).toBeInTheDocument();
    expect(screen.getByText("1984")).toBeInTheDocument();
  });

  it("fetches all books when the page loads", () => {
    render(<BooksPage />);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_ALL_BOOKS"
    });
  });

  it("searches books by title", async () => {
    const user = userEvent.setup();

    render(<BooksPage />);

    await user.type(screen.getByLabelText("Search by title:"), "Animal");

    expect(screen.getByText("Animal Farm")).toBeInTheDocument();
    expect(screen.queryByText("The Great Gatsby")).not.toBeInTheDocument();
    expect(screen.queryByText("1984")).not.toBeInTheDocument();
  });

  it("sorts books alphabetically from A to Z", async () => {
    const user = userEvent.setup();

    render(<BooksPage />);

    await user.selectOptions(screen.getByLabelText("Sort books by:"), "title");

    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent)
      .filter((text) =>
        ["1984", "Animal Farm", "The Great Gatsby"].includes(text ?? "")
      );

    expect(titles).toEqual(["1984", "Animal Farm", "The Great Gatsby"]);
  });

  it("sorts books by oldest date first", async () => {
    const user = userEvent.setup();

    render(<BooksPage />);

    await user.selectOptions(screen.getByLabelText("Sort by date:"), "asc");

    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent)
      .filter((text) =>
        ["1984", "Animal Farm", "The Great Gatsby"].includes(text ?? "")
      );

    expect(titles).toEqual(["The Great Gatsby", "Animal Farm", "1984"]);
  });

  it("navigates to book details when Show Book is clicked", async () => {
    const user = userEvent.setup();

    render(<BooksPage />);

    const bookTitle = screen.getByText("The Great Gatsby");
    const bookCard = bookTitle.closest(".card");

    expect(bookCard).not.toBeNull();

    const showBookButton = within(bookCard as HTMLElement).getByRole("button", {
      name: "Show Book"
    });

    await user.click(showBookButton);

    expect(mocks.navigate).toHaveBeenCalledWith("/book/1");
  });

  it("displays the loading message", () => {
    mocks.loadingState.isLoading = true;

    render(<BooksPage />);

    expect(screen.getByText("Loading books...")).toBeInTheDocument();
  });

  it("displays an error message", () => {
    mocks.loadingState.error = "Failed to fetch books";

    render(<BooksPage />);

    expect(
      screen.getByText("Error: Failed to fetch books")
    ).toBeInTheDocument();
  });

  it("displays a message when no books are found", () => {
    mocks.books = [];

    render(<BooksPage />);

    expect(
      screen.getByText("No books found on this page.")
    ).toBeInTheDocument();
  });

  it("displays pagination when there are more than six books", () => {
    mocks.books = Array.from({ length: 7 }, (_, index) => ({
      id: index + 1,
      title: `Book ${index + 1}`,
      author: "Test Author",
      description: "Test description",
      imgs: [],
      createdAt: "2024-01-01"
    }));

    render(<BooksPage />);

    expect(screen.getByRole("button", { name: "Next" })).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Previous" })
    ).toBeInTheDocument();
  });
});
