import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BooksUser from "../../pages/Book/BooksUser";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  navigate: vi.fn(),

  user: {
    firebaseUid: "firebase-user-123",
    firstname: "John",
    lastname: "Smith",
    username: "john_smith",
    email: "john@gmail.com"
  },

  userBooks: [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description: "A classic novel.",
      imgs: ["https://example.com/gatsby.jpg"]
    },
    {
      id: 2,
      title: "Animal Farm",
      author: "George Orwell",
      description: "A political novel.",
      imgs: ["https://example.com/animal.jpg"]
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

      bookSlice: {
        userBooks: mocks.userBooks
      },

      loadingErrorSlice: mocks.loadingState
    })
}));

// Mock React Router
vi.mock("react-router-dom", () => ({
  useNavigate: () => mocks.navigate
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    container: "container",
    header: "header",
    title: "title",
    subtitle: "subtitle",
    bookGrid: "bookGrid",
    bookCard: "bookCard",
    imageContainer: "imageContainer",
    bookImage: "bookImage",
    bookTitle: "bookTitle",
    author: "author",
    description: "description",
    buttonGroup: "buttonGroup",
    button: "button",
    deleteButton: "deleteButton",
    message: "message",
    error: "error",
    messageContainer: "messageContainer"
  })
}));

describe("BooksUser component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.user = {
      firebaseUid: "firebase-user-123",
      firstname: "John",
      lastname: "Smith",
      username: "john_smith",
      email: "john@gmail.com"
    };

    mocks.userBooks = [
      {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A classic novel.",
        imgs: ["https://example.com/gatsby.jpg"]
      },
      {
        id: 2,
        title: "Animal Farm",
        author: "George Orwell",
        description: "A political novel.",
        imgs: ["https://example.com/animal.jpg"]
      }
    ];

    mocks.loadingState.isLoading = false;
    mocks.loadingState.error = null;
  });

  it("renders the user's library and books", () => {
    render(<BooksUser />);

    expect(
      screen.getByRole("heading", { name: "My Library" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Your personal collection of books, all in one place.")
    ).toBeInTheDocument();

    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
    expect(screen.getByText("Animal Farm")).toBeInTheDocument();

    expect(screen.getByText("F. Scott Fitzgerald")).toBeInTheDocument();
    expect(screen.getByText("George Orwell")).toBeInTheDocument();
  });

  it("fetches the user's books when the page loads", () => {
    render(<BooksUser />);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_USER_BOOKS",
      payload: "firebase-user-123"
    });
  });

  it("deletes a book from the user's library", async () => {
    const user = userEvent.setup();

    render(<BooksUser />);

    const deleteButtons = screen.getAllByRole("button", {
      name: "Delete Book From Library"
    });

    await user.click(deleteButtons[0]);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "DELETE_USER_BOOK",
      payload: "1"
    });
  });

  it("navigates to book details when View Book is clicked", async () => {
    const user = userEvent.setup();

    render(<BooksUser />);

    const bookTitle = screen.getByText("The Great Gatsby");
    const bookCard = bookTitle.closest(".bookCard");

    expect(bookCard).not.toBeNull();

    const viewButton = screen.getAllByRole("button", {
      name: "View Book"
    })[0];

    await user.click(viewButton);

    expect(mocks.navigate).toHaveBeenCalledWith("/book/1");
  });

  it("displays the loading message", () => {
    mocks.loadingState.isLoading = true;

    render(<BooksUser />);

    expect(screen.getByText("Loading your books...")).toBeInTheDocument();
  });

  it("displays an error message", () => {
    mocks.loadingState.error = "Failed to fetch user books";

    render(<BooksUser />);

    expect(screen.getByText("Failed to fetch user books")).toBeInTheDocument();
  });

  it("displays a message when the user has no books", () => {
    mocks.userBooks = [];

    render(<BooksUser />);

    expect(
      screen.getByText("You haven't added any books to your library yet.")
    ).toBeInTheDocument();
  });

  it("does not fetch books when the user has no Firebase UID", () => {
    mocks.user = {
      firebaseUid: "",
      firstname: "John",
      lastname: "Smith",
      username: "john_smith",
      email: "john@gmail.com"
    };

    render(<BooksUser />);

    expect(mocks.dispatch).not.toHaveBeenCalledWith({
      type: "FETCH_USER_BOOKS",
      payload: ""
    });
  });
});
