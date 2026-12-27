import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import RegisterPage from "../../pages/User/RegisterPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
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
      loadingErrorSlice: mocks.loadingState
    })
}));

// Mock navigation
vi.mock("react-router-dom", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  )
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    registerCard: "registerCard",
    title: "title",
    subtitle: "subtitle",
    form: "form",
    input: "input",
    button: "button"
  })
}));

describe("Register component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.loadingState.isLoading = false;
    mocks.loadingState.error = null;
  });

  it("renders the registration form", () => {
    render(<RegisterPage />);

    expect(
      screen.getByRole("heading", { name: "Create an Account" })
    ).toBeInTheDocument();

    expect(screen.getByPlaceholderText("First name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Last name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Password (at least 6 characters)")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Register" })
    ).toBeInTheDocument();
  });

  it("allows the user to enter registration details", async () => {
    const user = userEvent.setup();

    render(<RegisterPage />);

    await user.type(screen.getByPlaceholderText("First name"), "John");
    await user.type(screen.getByPlaceholderText("Last name"), "Smith");
    await user.type(screen.getByPlaceholderText("Username"), "john_smith");
    await user.type(screen.getByPlaceholderText("Email"), "john@gmail.com");
    await user.type(
      screen.getByPlaceholderText("Password (at least 6 characters)"),
      "secret123"
    );

    expect(screen.getByPlaceholderText("First name")).toHaveValue("John");
    expect(screen.getByPlaceholderText("Last name")).toHaveValue("Smith");
    expect(screen.getByPlaceholderText("Username")).toHaveValue("john_smith");
    expect(screen.getByPlaceholderText("Email")).toHaveValue("john@gmail.com");
    expect(
      screen.getByPlaceholderText("Password (at least 6 characters)")
    ).toHaveValue("secret123");
  });

  it("dispatches the correct registration action", async () => {
    const user = userEvent.setup();

    render(<RegisterPage />);

    await user.type(screen.getByPlaceholderText("First name"), "John");
    await user.type(screen.getByPlaceholderText("Last name"), "Smith");
    await user.type(screen.getByPlaceholderText("Username"), "john_smith");
    await user.type(screen.getByPlaceholderText("Email"), "john@gmail.com");
    await user.type(
      screen.getByPlaceholderText("Password (at least 6 characters)"),
      "secret123"
    );

    await user.click(screen.getByRole("button", { name: "Register" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_REGISTER_USER",
      payload: {
        firstname: "John",
        lastname: "Smith",
        username: "john_smith",
        email: "john@gmail.com",
        password: "secret123"
      }
    });
  });

  it("disables the register button while loading", () => {
    mocks.loadingState.isLoading = true;

    render(<RegisterPage />);

    const button = screen.getByRole("button", {
      name: "Registering..."
    });

    expect(button).toBeDisabled();
  });

  it("does not submit the form when required fields are empty", async () => {
    const user = userEvent.setup();

    render(<RegisterPage />);

    await user.click(screen.getByRole("button", { name: "Register" }));

    expect(mocks.dispatch).not.toHaveBeenCalled();
  });
});
