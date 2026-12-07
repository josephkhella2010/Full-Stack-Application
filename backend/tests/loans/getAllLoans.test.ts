import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { Loan } from "../../models/LoanSchema.js";

const { mockAuthEnabled } = vi.hoisted(() => ({
  mockAuthEnabled: { value: true }
}));

// Mock Firebase authentication middleware
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (_req: Request, _res: Response, next: NextFunction) => {
    if (mockAuthEnabled.value) {
      next();
    } else {
      next();
    }
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

describe("GET /api/loans", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthEnabled.value = true;
  });

  // 1. Successfully fetch all active loans
  it("should return all active loans successfully", async () => {
    const mockLoans = [
      {
        id: 1,
        status: "active",
        book: {
          id: 1,
          title: "The Hobbit"
        },
        user: {
          id: 1,
          username: "testuser"
        }
      },
      {
        id: 2,
        status: "active",
        book: {
          id: 2,
          title: "Harry Potter"
        },
        user: {
          id: 2,
          username: "anotheruser"
        }
      }
    ];

    vi.spyOn(Loan, "findAll").mockResolvedValue(
      mockLoans as unknown as Awaited<ReturnType<typeof Loan.findAll>>
    );

    const response = await request(app).get("/api/loans");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "All loans fetched successfully",
      count: 2,
      loans: mockLoans
    });

    expect(Loan.findAll).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          status: "active"
        },
        order: [["loanDate", "DESC"]]
      })
    );
  });

  // 2. No active loans found
  it("should return an empty array when there are no active loans", async () => {
    vi.spyOn(Loan, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof Loan.findAll>>
    );

    const response = await request(app).get("/api/loans");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "All loans fetched successfully",
      count: 0,
      loans: []
    });
  });

  // 3. Database error
  it("should return 500 when fetching loans fails", async () => {
    vi.spyOn(Loan, "findAll").mockRejectedValue(new Error("Database error"));

    const response = await request(app).get("/api/loans");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to fetch all loans"
    });
  });
});
