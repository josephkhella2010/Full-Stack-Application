import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookDetailsPage from "../../pages/Book/BookInfoPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  params: {
    id: "1"
  },
  book: {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A classic novel about the American Dream.",
    imgs: ["https://example.com/book.jpg"]
  } as {
    id: number;
    title: string;
    author: string;
    description: string;
    imgs: string[];
  } | null,
  userBooks: [] as { id: number }[],
  user: {
    firebaseUid: "firebase-user-123"
  } as { firebaseUid: string } | null,
  activeLoan: null as {
    id: number;
    bookId: number;
    userId: string;
    status: string;
  } | null,
  loading: {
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
        bookById: mocks.book,
        userBooks: mocks.userBooks
      },
      userSlice: {
        userStore: {
          userStoraged: mocks.user
        }
      },
      loanSlice: {
        activeLoan: mocks.activeLoan
      },
      loadingErrorSlice: mocks.loading
    })
}));

// Mock route parameters
vi.mock("react-router-dom", () => ({
  useParams: () => mocks.params
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    container: "container",
    imageSection: "imageSection",
    bookImage: "bookImage",
    detailsSection: "detailsSection",
    title: "title",
    author: "author",
    description: "description",
    divider: "divider",
    actions: "actions",
    buttonGroup: "buttonGroup",
    button: "button",
    returnButton: "returnButton",
    loading: "loading",
    error: "error",
    notFound: "notFound"
  })
}));

describe("BookDetails component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.params.id = "1";

    mocks.book = {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description: "A classic novel about the American Dream.",
      imgs: ["https://example.com/book.jpg"]
    };

    mocks.userBooks = [];

    mocks.user = {
      firebaseUid: "firebase-user-123"
    };

    mocks.activeLoan = null;

    mocks.loading.isLoading = false;
    mocks.loading.error = null;
  });

  it("renders book information", () => {
    render(<BookDetailsPage />);

    expect(
      screen.getByRole("heading", { name: "The Great Gatsby" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "F. Scott Fitzgerald" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("A classic novel about the American Dream.")
    ).toBeInTheDocument();

    expect(screen.getByAltText("The Great Gatsby")).toBeInTheDocument();
  });

  it("fetches book, loan and user library information", () => {
    render(<BookDetailsPage />);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_BOOK_BY_ID",
      payload: 1
    });

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_BOOK_LOAN",
      payload: 1
    });

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_USER_BOOKS",
      payload: "firebase-user-123"
    });
  });

  it("adds a book to the user's library", async () => {
    const user = userEvent.setup();

    render(<BookDetailsPage />);

    await user.click(screen.getByRole("button", { name: "Add to My Library" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "ADD_BOOK_TO_USER",
      payload: {
        bookId: 1,
        userId: "firebase-user-123"
      }
    });
  });

  it("loans a book", async () => {
    const user = userEvent.setup();

    render(<BookDetailsPage />);

    await user.click(screen.getByRole("button", { name: "Loan Book" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "CREATE_LOAN",
      payload: 1
    });
  });

  it("does not allow adding a book that is already in the library", () => {
    mocks.userBooks = [{ id: 1 }];

    render(<BookDetailsPage />);

    expect(
      screen.getByRole("button", { name: "Already in My Library" })
    ).toBeDisabled();
  });

  it("displays loading message", () => {
    mocks.loading.isLoading = true;

    render(<BookDetailsPage />);

    expect(screen.getByText("Loading book...")).toBeInTheDocument();
  });

  it("displays an error message", () => {
    mocks.loading.error = "Failed to fetch book";

    render(<BookDetailsPage />);

    expect(screen.getByText("Failed to fetch book")).toBeInTheDocument();
  });

  it("displays book not found when no book exists", () => {
    mocks.book = null;

    render(<BookDetailsPage />);

    expect(screen.getByText("Book not found.")).toBeInTheDocument();
  });

  it("allows the owner to return their borrowed book", async () => {
    const user = userEvent.setup();

    mocks.activeLoan = {
      id: 10,
      bookId: 1,
      userId: "firebase-user-123",
      status: "active"
    };

    render(<BookDetailsPage />);

    await user.click(screen.getByRole("button", { name: "Return Book" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "RETURN_LOAN",
      payload: 10
    });
  });

  it("does not allow another user to return the borrowed book", () => {
    mocks.activeLoan = {
      id: 10,
      bookId: 1,
      userId: "another-user",
      status: "active"
    };

    render(<BookDetailsPage />);

    expect(
      screen.getByRole("button", {
        name: "This book is borrowed by another user"
      })
    ).toBeDisabled();

    expect(screen.getByRole("button", { name: "Return Book" })).toBeDisabled();
  });
});
