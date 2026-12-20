import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PaginatedPage from "../../pages/Book/PaginatedBooksPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  navigate: vi.fn(),
  setSearchParams: vi.fn(),
  searchParams: new URLSearchParams("page=1"),
  state: {
    bookSlice: {
      books: [] as Array<{
        id: number;
        title: string;
        author: string;
        category: string;
        description: string;
        imgs?: string[];
      }>,
      pagination: {
        totalPages: 3,
        totalItems: 21,
        filteredItemsOnPage: 1,
        hasPreviousPage: false,
        hasNextPage: true
      }
    },
    loadingErrorSlice: {
      isLoading: false,
      error: null as string | null
    }
  }
}));

vi.mock("react-redux", () => ({
  useDispatch: () => mocks.dispatch,
  useSelector: (selector: (state: typeof mocks.state) => unknown) =>
    selector(mocks.state)
}));

vi.mock("react-router-dom", () => ({
  useNavigate: () => mocks.navigate,
  useSearchParams: () => [mocks.searchParams, mocks.setSearchParams]
}));

describe("PaginatedPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.searchParams = new URLSearchParams("page=1");

    mocks.state.bookSlice.books = [
      {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Drama",
        description: "A classic novel."
      }
    ];

    mocks.state.bookSlice.pagination = {
      totalPages: 3,
      totalItems: 21,
      filteredItemsOnPage: 1,
      hasPreviousPage: false,
      hasNextPage: true
    };

    mocks.state.loadingErrorSlice = {
      isLoading: false,
      error: null
    };
  });

  it("should display the Books heading", () => {
    render(<PaginatedPage />);

    expect(screen.getByRole("heading", { name: "Books" })).toBeInTheDocument();
  });

  it("should display books from Redux", () => {
    render(<PaginatedPage />);

    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
    expect(screen.getByText("By F. Scott Fitzgerald")).toBeInTheDocument();
  });

  it("should display loading message", () => {
    mocks.state.loadingErrorSlice.isLoading = true;

    render(<PaginatedPage />);

    expect(screen.getByText("Loading books...")).toBeInTheDocument();
  });

  it("should display error message", () => {
    mocks.state.loadingErrorSlice.error = "Failed to load books";

    render(<PaginatedPage />);

    expect(screen.getByText("Failed to load books")).toBeInTheDocument();
  });

  it("should display empty books message", () => {
    mocks.state.bookSlice.books = [];

    render(<PaginatedPage />);

    expect(
      screen.getByText("No books found on this page.")
    ).toBeInTheDocument();
  });

  it("should dispatch pagination action when page loads", async () => {
    render(<PaginatedPage />);

    await waitFor(() => {
      expect(mocks.dispatch).toHaveBeenCalledWith({
        type: "FETCH_PAGINATION_BOOKS",
        payload: {
          page: 1,
          limit: 7,
          title: undefined,
          category: undefined,
          sortBy: "date",
          dateOrder: "desc",
          titleOrder: "az"
        }
      });
    });
  });

  it("should search books by title", async () => {
    const user = userEvent.setup();

    render(<PaginatedPage />);

    await user.type(
      screen.getByPlaceholderText("Enter book title..."),
      "Gatsby"
    );

    await waitFor(() => {
      expect(mocks.dispatch).toHaveBeenLastCalledWith(
        expect.objectContaining({
          type: "FETCH_PAGINATION_BOOKS",
          payload: expect.objectContaining({
            title: "Gatsby"
          })
        })
      );
    });
  });

  it("should filter books by category", async () => {
    const user = userEvent.setup();

    render(<PaginatedPage />);

    const selects = screen.getAllByRole("combobox");

    await user.selectOptions(selects[0], "drama");

    await waitFor(() => {
      expect(mocks.dispatch).toHaveBeenLastCalledWith(
        expect.objectContaining({
          type: "FETCH_PAGINATION_BOOKS",
          payload: expect.objectContaining({
            category: "drama"
          })
        })
      );
    });
  });

  it("should change sorting to title", async () => {
    const user = userEvent.setup();

    render(<PaginatedPage />);

    const selects = screen.getAllByRole("combobox");

    await user.selectOptions(selects[1], "title");

    expect(screen.getByText("Title order")).toBeInTheDocument();

    await waitFor(() => {
      expect(mocks.dispatch).toHaveBeenLastCalledWith(
        expect.objectContaining({
          type: "FETCH_PAGINATION_BOOKS",
          payload: expect.objectContaining({
            sortBy: "title"
          })
        })
      );
    });
  });

  it("should navigate to book details", async () => {
    const user = userEvent.setup();

    render(<PaginatedPage />);

    await user.click(screen.getByRole("button", { name: "View details" }));

    expect(mocks.navigate).toHaveBeenCalledWith("/book/1");
  });

  it("should change to the next page", async () => {
    const user = userEvent.setup();

    render(<PaginatedPage />);

    await user.click(screen.getByRole("button", { name: "Next" }));

    expect(mocks.setSearchParams).toHaveBeenCalledWith({
      page: "2"
    });
  });

  it("should disable Previous on the first page", () => {
    render(<PaginatedPage />);

    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  });
});
