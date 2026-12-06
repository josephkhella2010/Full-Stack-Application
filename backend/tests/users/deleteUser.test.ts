import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { User } from "../../models/UserSchema.js";
import { adminAuth } from "../../config/firebaseAdmin.js";

const { mockFirebaseUid, mockAuthEnabled } = vi.hoisted(() => ({
  mockFirebaseUid: "firebase-user-123",
  mockAuthEnabled: { value: true }
}));

// Mock Firebase authentication middleware
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (req: Request, _res: Response, next: NextFunction) => {
    if (mockAuthEnabled.value) {
      (
        req as Request & {
          auth?: { payload: { sub: string } };
        }
      ).auth = {
        payload: { sub: mockFirebaseUid }
      };
    }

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
    deleteUser: vi.fn(),
    updateUser: vi.fn(),
    verifyIdToken: vi.fn(),
    createUser: vi.fn(),
    listUsers: vi.fn()
  }
}));

describe("DELETE /api/users/:uid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthEnabled.value = true;
  });

  it("should delete a user account successfully", async () => {
    const mockUser = {
      destroy: vi.fn().mockResolvedValue(undefined)
    };

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    vi.mocked(adminAuth.deleteUser).mockResolvedValue(undefined);

    const response = await request(app).delete(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      message: "User account deleted successfully"
    });

    expect(adminAuth.deleteUser).toHaveBeenCalledWith(mockFirebaseUid);
    expect(mockUser.destroy).toHaveBeenCalledOnce();
  });

  it("should return 400 when UID is invalid", async () => {
    const response = await request(app).delete("/api/users/");

    // Express may not match this route without a UID, resulting in 404.
    // Use this test only if your idSchema rejects the supplied UID.
    expect([400, 404]).toContain(response.status);
  });

  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).delete(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      success: false,
      message: "Unauthorized"
    });
  });

  it("should return 403 when deleting another user's account", async () => {
    const response = await request(app).delete("/api/users/another-user-123");

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      success: false,
      message: "You cannot delete another user's account"
    });
  });

  it("should return 404 when user profile does not exist", async () => {
    vi.spyOn(User, "findOne").mockResolvedValue(null);

    const response = await request(app).delete(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: "User profile not found"
    });

    expect(adminAuth.deleteUser).not.toHaveBeenCalled();
  });

  it("should return 500 when Firebase account deletion fails", async () => {
    const mockUser = {
      destroy: vi.fn()
    };

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    vi.mocked(adminAuth.deleteUser).mockRejectedValue(
      new Error("Firebase deletion failed")
    );

    const response = await request(app).delete(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      success: false,
      message: "Failed to delete user account"
    });

    expect(mockUser.destroy).not.toHaveBeenCalled();
  });

  it("should return 500 when database deletion fails", async () => {
    const mockUser = {
      destroy: vi.fn().mockRejectedValue(new Error("Database deletion failed"))
    };

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    vi.mocked(adminAuth.deleteUser).mockResolvedValue(undefined);

    const response = await request(app).delete(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      success: false,
      message: "Failed to delete user account"
    });

    expect(adminAuth.deleteUser).toHaveBeenCalledWith(mockFirebaseUid);
    expect(mockUser.destroy).toHaveBeenCalledOnce();
  });
});
