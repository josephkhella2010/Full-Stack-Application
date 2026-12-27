import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import Login from "../../pages/User/loginPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  navigate: vi.fn(),
  loadingState: {
    isLoading: false,
    error: null as string | null
  },
  authState: {
    isLoggedIn: false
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

// Mock authentication
vi.mock("../../utilities/IsLoggedFunction", () => ({
  useAuth: () => mocks.authState
}));

// Mock navigation
vi.mock("react-router-dom", () => ({
  useNavigate: () => mocks.navigate,
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  )
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    loginCard: "loginCard",
    title: "title",
    subtitle: "subtitle",
    form: "form",
    field: "field",
    label: "label",
    input: "input",
    button: "button"
  })
}));

describe("Login component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.loadingState.isLoading = false;
    mocks.loadingState.error = null;
    mocks.authState.isLoggedIn = false;
  });

  it("renders the login form", () => {
    render(<Login />);

    expect(
      screen.getByRole("heading", { name: "Welcome Back" })
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
  });

  it("allows the user to enter email and password", async () => {
    const user = userEvent.setup();

    render(<Login />);

    await user.type(screen.getByLabelText("Email"), "jos@gmail.com");

    await user.type(screen.getByLabelText("Password"), "000000");

    expect(screen.getByLabelText("Email")).toHaveValue("jos@gmail.com");
    expect(screen.getByLabelText("Password")).toHaveValue("000000");
  });

  it("dispatches the correct login action", async () => {
    const user = userEvent.setup();

    render(<Login />);

    await user.type(screen.getByLabelText("Email"), "jos@gmail.com");

    await user.type(screen.getByLabelText("Password"), "000000");

    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_LOGIN_USER",
      payload: {
        email: "jos@gmail.com",
        password: "000000"
      }
    });
  });

  it("disables the login button while loading", () => {
    mocks.loadingState.isLoading = true;

    render(<Login />);

    const button = screen.getByRole("button", {
      name: "Logging in..."
    });

    expect(button).toBeDisabled();
  });

  it("redirects logged-in users to the home page", () => {
    mocks.authState.isLoggedIn = true;

    render(<Login />);

    expect(mocks.navigate).toHaveBeenCalledWith("/", {
      replace: true
    });
  });
});
