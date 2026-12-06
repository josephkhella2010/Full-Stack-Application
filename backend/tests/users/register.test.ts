import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { app } from "../../server.js";
import { User } from "../../models/UserSchema.js";
import { adminAuth } from "../../config/firebaseAdmin.js";
import { UniqueConstraintError } from "sequelize";

vi.mock("../../config/firebaseAdmin.js", () => ({
  adminAuth: {
    createUser: vi.fn(),
    deleteUser: vi.fn(),
    verifyIdToken: vi.fn()
  }
}));

describe("POST /api/register", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should register a user successfully", async () => {
    const mockFirebaseUser = {
      uid: "firebase-user-123"
    };

    const mockUser = {
      get: (field: string) => {
        const user = {
          id: 1,
          firstname: "Test",
          lastname: "User",
          username: "testuser",
          email: "test@example.com",
          firebaseUid: "firebase-user-123"
        };

        return user[field as keyof typeof user];
      }
    };

    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null);

    vi.mocked(adminAuth.createUser).mockResolvedValue(
      mockFirebaseUser as Awaited<ReturnType<typeof adminAuth.createUser>>
    );

    vi.spyOn(User, "create").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.create>>
    );

    const response = await request(app).post("/api/register").send({
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      password: "Password123!"
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Registration successful");

    expect(response.body.user).toMatchObject({
      id: 1,
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      firebaseUid: "firebase-user-123"
    });

    expect(adminAuth.createUser).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "Password123!"
    });

    expect(User.create).toHaveBeenCalled();
  });

  it("should return 400 when registration data is invalid", async () => {
    const response = await request(app).post("/api/register").send({
      firstname: "",
      lastname: "",
      username: "",
      email: "invalid-email",
      password: ""
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors).toBeDefined();

    expect(adminAuth.createUser).not.toHaveBeenCalled();
  });

  it("should return 409 when username already exists", async () => {
    vi.spyOn(User, "findOne").mockResolvedValueOnce({
      id: 1,
      username: "testuser"
    } as unknown as Awaited<ReturnType<typeof User.findOne>>);

    const response = await request(app).post("/api/register").send({
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      password: "Password123!"
    });

    expect(response.status).toBe(409);

    expect(response.body).toEqual({
      success: false,
      message: "Username is already taken"
    });

    expect(adminAuth.createUser).not.toHaveBeenCalled();
  });

  it("should return 409 when email already exists", async () => {
    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({
        id: 1,
        email: "test@example.com"
      } as unknown as Awaited<ReturnType<typeof User.findOne>>);

    const response = await request(app).post("/api/register").send({
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      password: "Password123!"
    });

    expect(response.status).toBe(409);

    expect(response.body).toEqual({
      success: false,
      message: "Email is already registered"
    });

    expect(adminAuth.createUser).not.toHaveBeenCalled();
  });

  it("should return 409 for a database unique constraint error", async () => {
    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null);

    vi.mocked(adminAuth.createUser).mockResolvedValue({
      uid: "firebase-user-123"
    } as Awaited<ReturnType<typeof adminAuth.createUser>>);

    vi.spyOn(User, "create").mockRejectedValue(
      new UniqueConstraintError({
        message: "Duplicate username"
      })
    );

    const response = await request(app).post("/api/register").send({
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      password: "Password123!"
    });

    expect(response.status).toBe(409);

    expect(response.body).toEqual({
      success: false,
      message: "Email or username is already taken"
    });

    expect(adminAuth.deleteUser).toHaveBeenCalledWith("firebase-user-123");
  });

  it("should return 500 when Firebase account creation fails", async () => {
    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null);

    vi.mocked(adminAuth.createUser).mockRejectedValue(
      new Error("Firebase error")
    );

    const response = await request(app).post("/api/register").send({
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      password: "Password123!"
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Registration failed"
    });

    expect(adminAuth.deleteUser).not.toHaveBeenCalled();
  });

  it("should return 500 and delete Firebase user if PostgreSQL creation fails", async () => {
    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null);

    vi.mocked(adminAuth.createUser).mockResolvedValue({
      uid: "firebase-user-123"
    } as Awaited<ReturnType<typeof adminAuth.createUser>>);

    vi.spyOn(User, "create").mockRejectedValue(new Error("Database error"));

    vi.mocked(adminAuth.deleteUser).mockResolvedValue(undefined);

    const response = await request(app).post("/api/register").send({
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      password: "Password123!"
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Registration failed"
    });

    expect(adminAuth.deleteUser).toHaveBeenCalledWith("firebase-user-123");
  });
});
