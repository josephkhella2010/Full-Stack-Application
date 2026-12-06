import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { app } from "../../server.js";
import { User } from "../../models/UserSchema.js";
import { adminAuth } from "../../config/firebaseAdmin.js";

const { mockFetch } = vi.hoisted(() => ({
  mockFetch: vi.fn()
}));

// Mock Firebase Admin
vi.mock("../../config/firebaseAdmin.js", () => ({
  adminAuth: {
    verifyIdToken: vi.fn()
  }
}));

describe("POST /api/login", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.stubEnv("FIREBASE_WEB_API_KEY", "test-api-key");

    vi.stubGlobal("fetch", mockFetch);
  });

  it("should login successfully", async () => {
    const mockFirebaseData = {
      idToken: "mock-firebase-token"
    };

    const mockUser = {
      get: (field: string) => {
        const user = {
          id: 1,
          firebaseUid: "firebase-user-123",
          firstname: "Test",
          lastname: "User",
          username: "testuser",
          email: "test@example.com",
          createdAt: new Date(),
          updatedAt: new Date()
        };

        return user[field as keyof typeof user];
      }
    };

    mockFetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockFirebaseData)
    });

    vi.mocked(adminAuth.verifyIdToken).mockResolvedValue({
      uid: "firebase-user-123",
      email_verified: true
    } as Awaited<ReturnType<typeof adminAuth.verifyIdToken>>);

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    const response = await request(app).post("/api/login").send({
      email: "test@example.com",
      password: "password123"
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Login successful");
    expect(response.body.token).toBe("mock-firebase-token");

    expect(response.body.user).toMatchObject({
      id: 1,
      firebaseUid: "firebase-user-123",
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      emailVerified: true
    });

    expect(adminAuth.verifyIdToken).toHaveBeenCalledWith("mock-firebase-token");

    expect(User.findOne).toHaveBeenCalled();
  });

  it("should return 400 when login data is invalid", async () => {
    const response = await request(app).post("/api/login").send({
      email: "invalid-email",
      password: ""
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors).toBeDefined();

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("should return 401 when email or password is incorrect", async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue({
        error: {
          message: "INVALID_PASSWORD"
        }
      })
    });

    const response = await request(app).post("/api/login").send({
      email: "test@example.com",
      password: "wrongpassword"
    });

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "Invalid email or password"
    });
  });

  it("should return 404 when PostgreSQL user profile does not exist", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({
        idToken: "mock-firebase-token"
      })
    });

    vi.mocked(adminAuth.verifyIdToken).mockResolvedValue({
      uid: "firebase-user-123",
      email_verified: true
    } as Awaited<ReturnType<typeof adminAuth.verifyIdToken>>);

    vi.spyOn(User, "findOne").mockResolvedValue(null);

    const response = await request(app).post("/api/login").send({
      email: "test@example.com",
      password: "password123"
    });

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      success: false,
      message: "User profile not found"
    });
  });

  it("should return 500 when Firebase configuration is missing", async () => {
    vi.stubEnv("FIREBASE_WEB_API_KEY", "");

    const response = await request(app).post("/api/login").send({
      email: "test@example.com",
      password: "password123"
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Firebase configuration is missing"
    });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("should return 500 when Firebase verification fails", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({
        idToken: "mock-firebase-token"
      })
    });

    vi.mocked(adminAuth.verifyIdToken).mockRejectedValue(
      new Error("Firebase verification failed")
    );

    const response = await request(app).post("/api/login").send({
      email: "test@example.com",
      password: "password123"
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Login failed"
    });
  });
});
