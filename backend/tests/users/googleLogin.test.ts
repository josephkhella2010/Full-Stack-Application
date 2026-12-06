import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { app } from "../../server.js";
import { User } from "../../models/UserSchema.js";
import { adminAuth } from "../../config/firebaseAdmin.js";

vi.mock("../../config/firebaseAdmin.js", () => ({
  adminAuth: {
    verifyIdToken: vi.fn()
  }
}));

describe("POST /api/google", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should login an existing Google user successfully", async () => {
    const mockUser = {
      id: 1,
      firebaseUid: "firebase-user-123",
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com"
    };

    vi.mocked(adminAuth.verifyIdToken).mockResolvedValue({
      uid: "firebase-user-123",
      email: "test@example.com",
      name: "Test User",
      email_verified: true
    } as unknown as Awaited<ReturnType<typeof adminAuth.verifyIdToken>>);

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    const response = await request(app).post("/api/google").send({
      idToken: "mock-google-token"
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Login with Google successful");
    expect(response.body.token).toBe("mock-google-token");
    expect(response.body.user).toMatchObject({
      id: 1,
      firebaseUid: "firebase-user-123",
      email: "test@example.com"
    });

    expect(adminAuth.verifyIdToken).toHaveBeenCalledWith("mock-google-token");
  });

  it("should create a new user when no profile exists", async () => {
    const mockNewUser = {
      id: 2,
      firstname: "New",
      lastname: "User",
      username: "newuser",
      email: "new@example.com",
      firebaseUid: "firebase-user-456"
    };

    vi.mocked(adminAuth.verifyIdToken).mockResolvedValue({
      uid: "firebase-user-456",
      email: "new@example.com",
      name: "New User",
      email_verified: true
    } as unknown as Awaited<ReturnType<typeof adminAuth.verifyIdToken>>);

    const findOneSpy = vi.spyOn(User, "findOne");

    findOneSpy
      .mockResolvedValueOnce(null) // User does not exist
      .mockResolvedValueOnce(null) // Username is available
      .mockResolvedValueOnce(null); // Email is available

    vi.spyOn(User, "create").mockResolvedValue(
      mockNewUser as unknown as Awaited<ReturnType<typeof User.create>>
    );

    const response = await request(app).post("/api/google").send({
      idToken: "mock-google-token"
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.user).toMatchObject({
      firstname: "New",
      lastname: "User",
      username: "newuser",
      email: "new@example.com"
    });

    expect(User.create).toHaveBeenCalled();
  });

  it("should return 400 when the ID token is missing", async () => {
    const response = await request(app).post("/api/google").send({});

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid Google login data");

    expect(adminAuth.verifyIdToken).not.toHaveBeenCalled();
  });

  it("should return 401 when the Google email is not verified", async () => {
    vi.mocked(adminAuth.verifyIdToken).mockResolvedValue({
      uid: "firebase-user-123",
      email: "test@example.com",
      name: "Test User",
      email_verified: false
    } as unknown as Awaited<ReturnType<typeof adminAuth.verifyIdToken>>);

    const response = await request(app).post("/api/google").send({
      idToken: "mock-google-token"
    });

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "A verified Google email is required"
    });
  });

  it("should return 409 when the email belongs to another account", async () => {
    vi.mocked(adminAuth.verifyIdToken).mockResolvedValue({
      uid: "firebase-user-456",
      email: "existing@example.com",
      name: "Existing User",
      email_verified: true
    } as unknown as Awaited<ReturnType<typeof adminAuth.verifyIdToken>>);

    const findOneSpy = vi.spyOn(User, "findOne");

    findOneSpy
      .mockResolvedValueOnce(null) // Firebase UID does not exist
      .mockResolvedValueOnce(null) // Username is available
      .mockResolvedValueOnce({
        id: 1,
        email: "existing@example.com"
      } as unknown as Awaited<ReturnType<typeof User.findOne>>);

    const response = await request(app).post("/api/google").send({
      idToken: "mock-google-token"
    });

    expect(response.status).toBe(409);

    expect(response.body).toEqual({
      success: false,
      message:
        "An account with this email already exists. Please use your existing login method."
    });

    expect(User.create).not.toHaveBeenCalled();
  });

  it("should return 401 when Firebase token verification fails", async () => {
    vi.mocked(adminAuth.verifyIdToken).mockRejectedValue(
      new Error("Invalid Firebase token")
    );

    const response = await request(app).post("/api/google").send({
      idToken: "invalid-token"
    });

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "Google authentication failed"
    });
  });
});
