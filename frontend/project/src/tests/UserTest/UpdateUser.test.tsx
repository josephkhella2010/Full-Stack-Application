import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UpdateUserPage from "../../pages/User/UpdateUserPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  params: {
    id: "firebase-user-123" as string | undefined
  },
  user: {
    firebaseUid: "firebase-user-123",
    firstname: "John",
    lastname: "Smith",
    username: "john_smith",
    email: "john@gmail.com"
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
      }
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
    card: "card",
    title: "title",
    subtitle: "subtitle",
    form: "form",
    field: "field",
    label: "label",
    input: "input",
    button: "button",
    message: "message"
  })
}));

describe("UpdateUser component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.params.id = "firebase-user-123";

    mocks.user = {
      firebaseUid: "firebase-user-123",
      firstname: "John",
      lastname: "Smith",
      username: "john_smith",
      email: "john@gmail.com"
    };
  });

  it("renders the update profile form", () => {
    render(<UpdateUserPage />);

    expect(
      screen.getByRole("heading", { name: "Update Your Profile" })
    ).toBeInTheDocument();

    expect(screen.getByLabelText("First Name")).toHaveValue("John");
    expect(screen.getByLabelText("Last Name")).toHaveValue("Smith");
    expect(screen.getByLabelText("Username")).toHaveValue("john_smith");
    expect(screen.getByLabelText("Email")).toHaveValue("john@gmail.com");

    expect(
      screen.getByRole("button", { name: "Save Changes" })
    ).toBeInTheDocument();
  });

  it("allows the user to edit profile information", async () => {
    const user = userEvent.setup();

    render(<UpdateUserPage />);

    const firstnameInput = screen.getByLabelText("First Name");

    await user.clear(firstnameInput);
    await user.type(firstnameInput, "James");

    expect(firstnameInput).toHaveValue("James");
  });

  it("dispatches the correct update action", async () => {
    const user = userEvent.setup();

    render(<UpdateUserPage />);

    const firstnameInput = screen.getByLabelText("First Name");

    await user.clear(firstnameInput);
    await user.type(firstnameInput, "James");

    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_UPDATE_USER",
      payload: {
        id: "firebase-user-123",
        data: {
          ...mocks.user,
          firstname: "James"
        }
      }
    });
  });

  it("displays an error message when the user ID is missing", () => {
    mocks.params.id = undefined;

    render(<UpdateUserPage />);

    expect(screen.getByText("Invalid user ID.")).toBeInTheDocument();
  });

  it("displays a message when user information is unavailable", () => {
    mocks.params.id = "different-user-id";

    render(<UpdateUserPage />);

    expect(
      screen.getByText("User information is not available.")
    ).toBeInTheDocument();
  });
});
