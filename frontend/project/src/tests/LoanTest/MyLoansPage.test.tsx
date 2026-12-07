import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MyLoansPage from "../../pages/LoansPage/MyLoansPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),

  user: {
    firebaseUid: "firebase-user-123"
  },

  userLoans: [
    {
      id: 1,
      bookId: 10,
      loanDate: "2024-01-01",
      dueDate: "2024-01-15",
      returnedAt: null,
      status: "active",
      book: {
        id: 10,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        imgs: ["https://example.com/gatsby.jpg"]
      }
    },
    {
      id: 2,
      bookId: 20,
      loanDate: "2024-02-01",
      dueDate: "2024-02-15",
      returnedAt: "2024-02-14",
      status: "returned",
      book: {
        id: 20,
        title: "Animal Farm",
        author: "George Orwell",
        imgs: ["https://example.com/animal.jpg"]
      }
    }
  ],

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
      userSlice: {
        userStore: {
          userStoraged: mocks.user
        }
      },

      loanSlice: {
        userLoans: mocks.userLoans
      },

      loadingErrorSlice: mocks.loadingState
    })
}));

// Mock React Router
vi.mock("react-router-dom", () => ({
  Link: ({
    to,
    children,
    ...props
  }: {
    to: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={to} {...props}>
      {children}
    </a>
  )
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    container: "container",
    header: "header",
    title: "title",
    subtitle: "subtitle",
    loanGrid: "loanGrid",
    loanCard: "loanCard",
    bookImage: "bookImage",
    bookTitle: "bookTitle",
    author: "author",
    loanInfo: "loanInfo",
    status: "status",
    returnedStatus: "returnedStatus",
    returnedInfo: "returnedInfo",
    actions: "actions",
    viewLink: "viewLink",
    returnButton: "returnButton",
    message: "message",
    error: "error",
    divider: "divider"
  })
}));

describe("MyLoansPage component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.user = {
      firebaseUid: "firebase-user-123"
    };

    mocks.userLoans = [
      {
        id: 1,
        bookId: 10,
        loanDate: "2024-01-01",
        dueDate: "2024-01-15",
        returnedAt: null,
        status: "active",
        book: {
          id: 10,
          title: "The Great Gatsby",
          author: "F. Scott Fitzgerald",
          imgs: ["https://example.com/gatsby.jpg"]
        }
      },
      {
        id: 2,
        bookId: 20,
        loanDate: "2024-02-01",
        dueDate: "2024-02-15",
        returnedAt: "2024-02-14",
        status: "returned",
        book: {
          id: 20,
          title: "Animal Farm",
          author: "George Orwell",
          imgs: ["https://example.com/animal.jpg"]
        }
      }
    ];

    mocks.loadingState.isLoading = false;
    mocks.loadingState.error = null;
  });

  it("renders the My Loans heading and subtitle", () => {
    render(<MyLoansPage />);

    expect(
      screen.getByRole("heading", { name: "My Loans" })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Keep track of the books you've borrowed and their return dates."
      )
    ).toBeInTheDocument();
  });

  it("fetches the user's loans when the page loads", () => {
    render(<MyLoansPage />);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_USER_LOANS"
    });
  });

  it("displays the user's borrowed books", () => {
    render(<MyLoansPage />);

    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
    expect(screen.getByText("Animal Farm")).toBeInTheDocument();

    expect(screen.getByText("Author: F. Scott Fitzgerald")).toBeInTheDocument();

    expect(screen.getByText("Author: George Orwell")).toBeInTheDocument();
  });

  it("displays loan dates and due dates", () => {
    render(<MyLoansPage />);

    expect(screen.getAllByText(/Loan date:/)).toHaveLength(2);
    expect(screen.getAllByText(/Due date:/)).toHaveLength(2);
  });

  it("displays the correct loan statuses", () => {
    render(<MyLoansPage />);

    expect(screen.getByText("active")).toBeInTheDocument();
    expect(screen.getByText("returned")).toBeInTheDocument();
  });

  it("displays the returned date for returned books", () => {
    render(<MyLoansPage />);

    expect(screen.getByText(/Returned:/)).toBeInTheDocument();
  });

  it("dispatches the return action when Return Book is clicked", async () => {
    const user = userEvent.setup();

    render(<MyLoansPage />);

    const returnButtons = screen.getAllByRole("button", {
      name: "Return Book"
    });

    await user.click(returnButtons[0]);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "RETURN_LOAN",
      payload: 1
    });
  });

  it("disables the Return Book button for an already returned loan", () => {
    render(<MyLoansPage />);

    const returnButtons = screen.getAllByRole("button", {
      name: "Return Book"
    });

    expect(returnButtons[0]).toBeEnabled();
    expect(returnButtons[1]).toBeDisabled();
  });

  it("displays the loading message while loans are loading", () => {
    mocks.loadingState.isLoading = true;

    render(<MyLoansPage />);

    expect(screen.getByText("Loading your loans...")).toBeInTheDocument();
  });

  it("provides links to the correct book pages", () => {
    render(<MyLoansPage />);

    const bookLinks = screen.getAllByRole("link", {
      name: "View book"
    });

    expect(bookLinks).toHaveLength(2);
    expect(bookLinks[0]).toHaveAttribute("href", "/book/10");
    expect(bookLinks[1]).toHaveAttribute("href", "/book/20");
  });

  it("displays a message when the user has no loans", () => {
    mocks.userLoans = [];

    render(<MyLoansPage />);

    expect(
      screen.getByText("You haven't borrowed any books yet.")
    ).toBeInTheDocument();
  });

  it("displays a login message when the user is not authenticated", () => {
    mocks.user = {
      firebaseUid: ""
    };

    render(<MyLoansPage />);

    expect(
      screen.getByText("Please log in to see your loans.")
    ).toBeInTheDocument();

    expect(mocks.dispatch).not.toHaveBeenCalledWith({
      type: "FETCH_USER_LOANS"
    });
  });

  it("displays an error message when fetching loans fails", () => {
    mocks.loadingState.error = "Failed to fetch loans";

    render(<MyLoansPage />);

    expect(screen.getByText("Failed to fetch loans")).toBeInTheDocument();
  });
});
