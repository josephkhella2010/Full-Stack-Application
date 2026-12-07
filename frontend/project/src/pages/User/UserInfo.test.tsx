import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import UserInfoPage from "../../pages/User/UserInfoPage";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  params: {
    id: "firebase-user-123" as string | undefined
  },
  userStore: {
    userStoraged: {
      firebaseUid: "firebase-user-123",
      firstname: "John",
      lastname: "Smith",
      username: "john_smith",
      email: "john@gmail.com"
    } as {
      firebaseUid: string;
      firstname: string;
      lastname: string;
      username: string;
      email: string;
    } | null,
    token: "test-token" as string | null
  },
  user: {
    firstname: "John",
    lastname: "Smith",
    username: "john_smith",
    email: "john@gmail.com"
  } as {
    firstname?: string;
    lastname?: string;
    username?: string;
    email?: string;
  } | null
}));

// Mock Redux
vi.mock("react-redux", () => ({
  useDispatch: () => mocks.dispatch,
  useSelector: (selector: (state: unknown) => unknown) =>
    selector({
      userSlice: {
        userStore: mocks.userStore,
        user: mocks.user
      }
    })
}));

// Mock route parameters and Navigate
vi.mock("react-router-dom", () => ({
  useParams: () => mocks.params,
  Navigate: ({ to }: { to: string }) => (
    <div data-testid="navigate">Redirecting to {to}</div>
  )
}));

// Mock React JSS
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({
    page: "page",
    card: "card",
    title: "title",
    infoList: "infoList",
    infoItem: "infoItem",
    label: "label",
    value: "value",
    emptyValue: "emptyValue"
  })
}));

describe("UserInfo component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.params.id = "firebase-user-123";

    mocks.userStore = {
      userStoraged: {
        firebaseUid: "firebase-user-123",
        firstname: "John",
        lastname: "Smith",
        username: "john_smith",
        email: "john@gmail.com"
      },
      token: "test-token"
    };

    mocks.user = {
      firstname: "John",
      lastname: "Smith",
      username: "john_smith",
      email: "john@gmail.com"
    };
  });

  it("renders the user's profile information", () => {
    render(<UserInfoPage />);

    expect(
      screen.getByRole("heading", { name: "User Information" })
    ).toBeInTheDocument();

    expect(screen.getByText("John")).toBeInTheDocument();
    expect(screen.getByText("Smith")).toBeInTheDocument();
    expect(screen.getByText("john_smith")).toBeInTheDocument();
    expect(screen.getByText("john@gmail.com")).toBeInTheDocument();
  });

  it("displays Not available when profile fields are missing", () => {
    mocks.user = null;

    render(<UserInfoPage />);

    expect(screen.getAllByText("Not available")).toHaveLength(4);
  });

  it("dispatches the action to fetch user information", () => {
    render(<UserInfoPage />);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "FETCH_USER_BY_ID",
      payload: {
        uid: "firebase-user-123"
      }
    });
  });

  it("redirects to login when the user is not authenticated", () => {
    mocks.userStore.token = null;

    render(<UserInfoPage />);

    expect(screen.getByTestId("navigate")).toHaveTextContent(
      "Redirecting to /login"
    );
  });

  it("redirects when the URL user ID does not match the logged-in user", () => {
    mocks.params.id = "different-user-id";

    render(<UserInfoPage />);

    expect(screen.getByTestId("navigate")).toHaveTextContent(
      "Redirecting to /login"
    );
  });
});
