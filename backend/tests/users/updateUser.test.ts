
import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { User } from "../../models/UserSchema.js";
import { adminAuth } from "../../config/firebaseAdmin.js";

const { mockFirebaseUid } = vi.hoisted(() => ({
  mockFirebaseUid: "firebase-user-123"
}));

// Mock Firebase authentication middleware
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (
    req: Request,
    _res: Response,
    next: NextFunction
  ) => {
    (req as Request & {
      auth?: { payload: { sub: string } };
    }).auth = {
      payload: { sub: mockFirebaseUid }
    };

    next();
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

// Mock Firebase Admin
vi.mock("../../config/firebaseAdmin.js", () => ({
  adminAuth: {
    updateUser: vi.fn(),
    verifyIdToken: vi.fn(),
    createUser: vi.fn(),
    deleteUser: vi.fn(),
    listUsers: vi.fn()
  }
}));

describe("PUT /api/users/:uid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should update a user successfully", async () => {
    const mockUserData = {
      id: 1,
      firebaseUid: mockFirebaseUid,
      firstname: "Updated",
      lastname: "User",
      username: "updateduser",
      email: "test@example.com",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const mockUser = {
      get: (field: string) =>
        mockUserData[field as keyof typeof mockUserData],
      update: vi.fn(async (data: Record<string, unknown>) => {
        Object.assign(mockUserData, data);
      })
    };

    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(
        mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
      );

    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        firstname: "Updated"
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("User updated successfully");

    expect(response.body.user.firstname).toBe("updated");

    expect(mockUser.update).toHaveBeenCalledWith({
      firstname: "updated"
    });
  });

  it("should return 400 when request body is invalid", async () => {
    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        email: "invalid-email"
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors).toBeDefined();
  });

  it("should return 400 when no fields are provided", async () => {
    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({});

    expect(response.status).toBe(400);

    expect(response.body).toEqual({
      success: false,
      message: "Please provide at least one field to update"
    });
  });

  it("should return 403 when updating another user's profile", async () => {
    const findOneSpy = vi.spyOn(User, "findOne");

    const response = await request(app)
      .put("/api/users/another-user-123")
      .send({
        firstname: "Updated"
      });

    expect(response.status).toBe(403);

    expect(response.body).toEqual({
      success: false,
      message: "You cannot update another user's profile"
    });

    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it("should return 404 when user profile does not exist", async () => {
    vi.spyOn(User, "findOne").mockResolvedValue(null);

    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        firstname: "Updated"
      });

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      success: false,
      message: "User profile not found"
    });
  });

  it("should return 409 when username already exists", async () => {
    const currentUser = {
      get: (field: string) => {
        const data = {
          id: 1,
          email: "test@example.com",
          username: "testuser"
        };

        return data[field as keyof typeof data];
      },
      update: vi.fn()
    };

    const existingUser = {
      get: (field: string) => {
        const data = {
          id: 2,
          username: "takenusername"
        };

        return data[field as keyof typeof data];
      }
    };

    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(
        currentUser as unknown as Awaited<ReturnType<typeof User.findOne>>
      )
      .mockResolvedValueOnce(
        existingUser as unknown as Awaited<ReturnType<typeof User.findOne>>
      );

    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        username: "takenusername"
      });

    expect(response.status).toBe(409);

    expect(response.body.message).toBe(
      "This username already exists. Please choose another username."
    );

    expect(currentUser.update).not.toHaveBeenCalled();
  });

  it("should return 409 when email already exists", async () => {
    const currentUser = {
      get: (field: string) => {
        const data = {
          id: 1,
          email: "test@example.com",
          username: "testuser"
        };

        return data[field as keyof typeof data];
      },
      update: vi.fn()
    };

    const existingUser = {
      get: (field: string) => {
        const data = {
          id: 2,
          email: "taken@example.com"
        };

        return data[field as keyof typeof data];
      }
    };

    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(
        currentUser as unknown as Awaited<ReturnType<typeof User.findOne>>
      )
      .mockResolvedValueOnce(
        existingUser as unknown as Awaited<ReturnType<typeof User.findOne>>
      );

    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        email: "taken@example.com"
      });

    expect(response.status).toBe(409);

    expect(response.body.message).toBe(
      "This email already exists. Please choose another email."
    );

    expect(currentUser.update).not.toHaveBeenCalled();
  });

  it("should return 500 when database update fails", async () => {
    const mockUser = {
      get: (field: string) => {
        const data = {
          id: 1,
          firebaseUid: mockFirebaseUid,
          email: "test@example.com"
        };

        return data[field as keyof typeof data];
      },
      update: vi.fn().mockRejectedValue(
        new Error("Database error")
      )
    };

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        firstname: "Updated"
      });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to update user"
    });
  });

  it("should update Firebase email when user changes email", async () => {
    const mockUserData = {
      id: 1,
      firebaseUid: mockFirebaseUid,
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "old@example.com",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const mockUser = {
      get: (field: string) =>
        mockUserData[field as keyof typeof mockUserData],
      update: vi.fn(async (data: Record<string, unknown>) => {
        Object.assign(mockUserData, data);
      })
    };

    vi.spyOn(User, "findOne")
      .mockResolvedValueOnce(
        mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
      )
      .mockResolvedValueOnce(null);

    vi.mocked(adminAuth.updateUser).mockResolvedValue(
      {} as Awaited<ReturnType<typeof adminAuth.updateUser>>
    );

    const response = await request(app)
      .put(`/api/users/${mockFirebaseUid}`)
      .send({
        email: "new@example.com"
      });

    expect(response.status).toBe(200);

    expect(adminAuth.updateUser).toHaveBeenCalledWith(
      mockFirebaseUid,
      { email: "new@example.com" }
    );

    expect(mockUser.update).toHaveBeenCalledWith({
      email: "new@example.com"
    });

    expect(response.body.user.email).toBe("new@example.com");
  });
});

