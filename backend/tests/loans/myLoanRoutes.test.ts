import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { Loan } from "../../models/LoanSchema.js";
import { app } from "../../server.js";
import type { Request, Response, NextFunction } from "express";

// Control whether the mocked middleware adds an authenticated user
const { mockAuthEnabled, mockFirebaseUid } = vi.hoisted(() => ({
  mockAuthEnabled: { value: true },
  mockFirebaseUid: "firebase-user-123"
}));

// Mock Firebase authentication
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

describe("GET /api/my-loans", () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    // Create a fresh spy before every test
    vi.spyOn(Loan, "findAll");

    mockAuthEnabled.value = true;
  });

  it("should return the logged-in user's active loans", async () => {
    const mockLoans = [
      {
        id: 1,
        userId: mockFirebaseUid,
        bookId: 10,
        status: "active",
        book: {
          id: 10,
          title: "Test Book"
        }
      }
    ];

    vi.spyOn(Loan, "findAll").mockResolvedValue(
      mockLoans as unknown as Awaited<ReturnType<typeof Loan.findAll>>
    );

    const response = await request(app).get("/api/my-loans");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Your loans fetched successfully");
    expect(response.body.count).toBe(1);
    expect(response.body.loans).toHaveLength(1);

    expect(Loan.findAll).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          userId: mockFirebaseUid,
          status: "active"
        },
        order: [["loanDate", "DESC"]]
      })
    );
  });

  it("should return an empty array when the user has no active loans", async () => {
    vi.spyOn(Loan, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof Loan.findAll>>
    );

    const response = await request(app).get("/api/my-loans");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(0);
    expect(response.body.loans).toEqual([]);
  });

  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).get("/api/my-loans");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("User authentication failed");

    expect(Loan.findAll).not.toHaveBeenCalled();
  });

  it("should return 500 when the database query fails", async () => {
    vi.spyOn(Loan, "findAll").mockRejectedValue(new Error("Database error"));

    const response = await request(app).get("/api/my-loans");

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Failed to fetch your loans");
  });
});
